import {
  faPause,
  faPlay,
  faVolumeHigh,
  faVolumeXmark,
} from "@fortawesome/pro-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { EIcons, Icon } from "@xm-package-katana-ui/icons";
import { Tooltip } from "@xm-package-katana-ui/popups";
import { KeyboardEvent, PointerEvent, useRef } from "react";

import RangeSlider from "../../../../ReusableComponents/CustomComponents/RangeSlider/RangeSlider";
import { TIMING_STEP_MS } from "../../../../ReusableMaterial/Constants/storyConstants";
import { clamp } from "../../../../ReusableMaterial/Functions/storyElements";
import {
  formatPlaybackTime,
  formatSeconds,
  getElementLabels,
  resolveElementTiming,
  toElementTiming,
} from "../../../../ReusableMaterial/Functions/storyTiming";
import {
  IStoryPlaybackControls,
  usePlaybackTime,
} from "../../../../ReusableMaterial/Hooks/useStoryPlayback";
import {
  IElementTiming,
  TStoryElement,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledSettingsSection,
  StyledSettingsSectionTitle,
} from "../ElementSettingsSideModal/ElementSettingsStyles";
import {
  StyledDurationHint,
  StyledPlayer,
  StyledPlayerControls,
  StyledPlayerTime,
  StyledPlayhead,
  StyledRoundButton,
  StyledTimeline,
  StyledTimelineMarker,
  StyledTimelineTrack,
} from "./DurationSettingsStyles";
import { StyledLabelWithInfo, StyledSettingsRow } from "./StorySettingsStyles";

interface IProps {
  playback: IStoryPlaybackControls;
  elements: TStoryElement[];
  onElementTimingChange(id: string, timing: IElementTiming): void;
}

const SEEK_KEY_STEP_MS = 500;

// Split out so only the time and the timeline re-render while playing
function PlayerTime({ playback }: { playback: IStoryPlaybackControls }) {
  const timeMs = usePlaybackTime(playback.clock);
  return (
    <StyledPlayerTime data-testid="story-playback-time">
      {formatPlaybackTime(timeMs)} /{" "}
      {formatPlaybackTime(playback.durationMs, Math.round)}
    </StyledPlayerTime>
  );
}

function PlaybackTimeline(props: {
  playback: IStoryPlaybackControls;
  markers: number[];
}) {
  const { markers, playback } = props;
  const { durationMs, onSeek } = playback;
  const timeMs = usePlaybackTime(playback.clock);
  const trackRef = useRef<HTMLDivElement>(null);
  const toPercent = (ms: number) => (ms / durationMs) * 100;

  const seekToPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect?.width) return;
    onSeek(clamp((clientX - rect.left) / rect.width, 0, 1) * durationMs);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekToPointer(e.clientX);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const deltas: Record<string, number> = {
      ArrowLeft: -SEEK_KEY_STEP_MS,
      ArrowRight: SEEK_KEY_STEP_MS,
    };
    if (e.key === "Home") onSeek(0);
    else if (e.key === "End") onSeek(durationMs);
    else if (deltas[e.key]) onSeek(timeMs + deltas[e.key]);
    else return;
    e.preventDefault();
    // Keeps the editor from reacting to the arrow keys
    e.stopPropagation();
  };

  return (
    <StyledTimeline
      role="slider"
      tabIndex={0}
      aria-label="Story timeline"
      aria-valuemin={0}
      aria-valuemax={durationMs}
      aria-valuenow={Math.round(timeMs)}
      aria-valuetext={formatPlaybackTime(timeMs)}
      data-testid="story-timeline"
      onPointerDown={handlePointerDown}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          seekToPointer(e.clientX);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <StyledTimelineTrack ref={trackRef}>
        {markers.map((ms) => (
          <StyledTimelineMarker
            key={ms}
            style={{ left: `${toPercent(ms)}%` }}
          />
        ))}
      </StyledTimelineTrack>
      <StyledPlayhead style={{ left: `${toPercent(timeMs)}%` }} />
    </StyledTimeline>
  );
}

export default function DurationSettings(props: IProps) {
  const { elements, onElementTimingChange, playback } = props;
  const { durationMs, hasAudio, isPlaying, muted } = playback;
  const labels = getElementLabels(elements);
  const timings = elements.map((el) => ({
    element: el,
    ...resolveElementTiming(el.timing, durationMs),
  }));
  // Every moment an element appears or disappears
  const markers = [
    ...new Set(
      timings.flatMap(({ end, start }) =>
        end < durationMs ? [start, end] : [start]
      )
    ),
  ];

  return (
    <StyledSettingsSection>
      <StyledSettingsSectionTitle>
        <StyledLabelWithInfo>
          Duration
          <Tooltip
            content={() => (
              <div>
                Drag the handles to set when each element appears. Press play to
                preview the animation.
              </div>
            )}
          >
            <span title="Duration info">
              <Icon icon={EIcons.INFO_CIRCLE} />
            </span>
          </Tooltip>
        </StyledLabelWithInfo>
      </StyledSettingsSectionTitle>

      <StyledPlayer>
        <StyledPlayerControls>
          <StyledRoundButton
            type="button"
            $filled
            aria-label={isPlaying ? "Pause story" : "Play story"}
            title={isPlaying ? "Pause" : "Play"}
            onClick={playback.onTogglePlay}
          >
            <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
          </StyledRoundButton>
          <PlayerTime playback={playback} />
          <StyledRoundButton
            type="button"
            aria-label={muted ? "Unmute story" : "Mute story"}
            title={
              hasAudio ? (muted ? "Unmute" : "Mute") : "This story has no sound"
            }
            disabled={!hasAudio}
            onClick={playback.onToggleMute}
          >
            <FontAwesomeIcon icon={muted ? faVolumeXmark : faVolumeHigh} />
          </StyledRoundButton>
        </StyledPlayerControls>
        <PlaybackTimeline playback={playback} markers={markers} />
      </StyledPlayer>

      {timings.length ? (
        timings.map(({ element, end, start }) => (
          <StyledSettingsRow key={element.id}>
            {labels.get(element.id)}
            <RangeSlider
              label={`${labels.get(element.id)} duration`}
              min={0}
              max={durationMs}
              step={TIMING_STEP_MS}
              minGap={TIMING_STEP_MS}
              start={start}
              end={end}
              formatValue={formatSeconds}
              onChange={(newStart, newEnd) =>
                onElementTimingChange(
                  element.id,
                  toElementTiming(newStart, newEnd, durationMs)
                )
              }
            />
          </StyledSettingsRow>
        ))
      ) : (
        <StyledDurationHint>
          Add elements to choose when they appear.
        </StyledDurationHint>
      )}
    </StyledSettingsSection>
  );
}
