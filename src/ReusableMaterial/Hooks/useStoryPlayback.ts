import {
  RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { clamp } from "../Functions/storyElements";

// Holds the playback time outside React state, so only the components that
// read it (via usePlaybackTime) re-render on every frame
export class PlaybackClock {
  private timeMs = 0;
  private listeners = new Set<() => void>();

  getTime = () => this.timeMs;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  setTime(ms: number) {
    if (ms === this.timeMs) return;
    this.timeMs = ms;
    this.listeners.forEach((listener) => listener());
  }
}

const subscribeToNothing = () => () => {};
const getZero = () => 0;

export const usePlaybackTime = (clock?: PlaybackClock | null) =>
  useSyncExternalStore(
    clock?.subscribe ?? subscribeToNothing,
    clock?.getTime ?? getZero
  );

interface IOptions {
  // Changing it (another story / media) rewinds the clock
  storyKey: string;
  durationMs: number;
  playing: boolean;
  muted: boolean;
  // The story's background video, if any; it drives the clock while playing
  videoRef: RefObject<HTMLVideoElement | null>;
  onEnded(): void;
  // The browser only allowed muted playback
  onAutoplayMuted?(): void;
  onPlaybackBlocked?(): void;
}

export const useStoryPlayback = (options: IOptions) => {
  const { durationMs, muted, playing, storyKey, videoRef } = options;
  const [clock] = useState(() => new PlaybackClock());
  const callbacksRef = useRef(options);

  useEffect(() => {
    callbacksRef.current = options;
  });

  const seek = useCallback(
    (ms: number) => {
      const time = clamp(ms, 0, durationMs);
      clock.setTime(time);
      if (videoRef.current) videoRef.current.currentTime = time / 1000;
    },
    [clock, durationMs, videoRef]
  );

  useEffect(() => {
    clock.setTime(0);
  }, [clock, storyKey]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted, storyKey, videoRef]);

  useEffect(() => {
    if (!playing) return;

    // Playing again after the end starts over
    if (clock.getTime() >= durationMs) clock.setTime(0);

    const video = videoRef.current;
    if (video) {
      video.currentTime = clock.getTime() / 1000;
      video.play().catch((e: DOMException) => {
        if (e.name !== "NotAllowedError") return;
        video.muted = true;
        callbacksRef.current.onAutoplayMuted?.();
        video.play().catch(() => callbacksRef.current.onPlaybackBlocked?.());
      });
    }

    let frame = 0;
    let lastFrameAt = performance.now();
    const tick = (now: number) => {
      // Incremental, so seeking while playing is picked up on the next frame
      const time = video
        ? video.currentTime * 1000
        : clock.getTime() + (now - lastFrameAt);
      lastFrameAt = now;

      if (time >= durationMs || video?.ended) {
        clock.setTime(durationMs);
        callbacksRef.current.onEnded();
        return;
      }
      clock.setTime(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      video?.pause();
    };
  }, [clock, durationMs, playing, storyKey, videoRef]);

  return { clock, seek };
};

// What the editor's Duration section needs to drive playback of the active story
export interface IStoryPlaybackControls {
  clock: PlaybackClock;
  durationMs: number;
  isPlaying: boolean;
  muted: boolean;
  hasAudio: boolean;
  onTogglePlay(): void;
  onToggleMute(): void;
  onSeek(ms: number): void;
}
