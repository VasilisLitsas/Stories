import {
  faChevronLeft,
  faChevronRight,
  faKeyboard,
  faPause,
  faPlay,
  faRotateRight,
  faVolumeHigh,
  faVolumeXmark,
  faXmark,
} from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import logo from "../../../../Assets/images/xmGlobalLogoSmall.svg";
import {
  DEVICES,
  STORY_DURATION_MS,
} from "../../../../ReusableMaterial/Constants/storyConstants";
import { EStoryMediaType } from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import { IStoryGroup } from "../../../../ReusableMaterial/Interfaces/IStory";
import StoryRenderer from "./StoryRenderer";
import {
  PREVIEW_BOTTOM_SPACE,
  PREVIEW_TOP_SPACE,
  StyledActiveStory,
  StyledAvatar,
  StyledCornerActions,
  StyledIconButton,
  StyledNavButton,
  StyledPreviewHeader,
  StyledPreviewOverlay,
  StyledProgressBar,
  StyledProgressBars,
  StyledProgressFill,
  StyledShortcuts,
  StyledSideSlot,
  StyledSideStory,
  StyledStage,
  StyledStoryIdentity,
} from "./StoryPreviewStyles";

interface IProps {
  storyGroup: IStoryGroup;
  onClose(): void;
}

// Size of the neighbouring stories relative to the playing one
const SIDE_STORY_RATIO = 0.6;
const MIN_STORY_HEIGHT = 160;

const SHORTCUTS = [
  { keys: "← / →", action: "Previous / next story" },
  { keys: "Space", action: "Play / pause" },
  { keys: "M", action: "Mute / unmute" },
  { keys: "Esc", action: "Close preview" },
];

const useViewportHeight = () => {
  const [height, setHeight] = useState(() => window.innerHeight);

  useEffect(() => {
    const handleResize = () => setHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return height;
};

export default function StoryPreview(props: IProps) {
  const { onClose, storyGroup } = props;
  const { stories } = storyGroup;
  const device = DEVICES[storyGroup.device];

  const [index, setIndex] = useState(0);
  // 0..1 of the current story
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const viewportHeight = useViewportHeight();

  const story = stories[index];
  const prevStory = stories[index - 1];
  const nextStory = stories[index + 1];
  const isVideo =
    story.settings.background.media?.type === EStoryMediaType.VIDEO;

  const storyHeight = Math.max(
    MIN_STORY_HEIGHT,
    viewportHeight - PREVIEW_TOP_SPACE - PREVIEW_BOTTOM_SPACE
  );
  const scale = storyHeight / device.height;
  const storyWidth = device.width * scale;
  const sideScale = scale * SIDE_STORY_RATIO;
  const sideSize = {
    width: device.width * sideScale,
    height: device.height * sideScale,
  };

  const updateProgress = (value: number) => {
    progressRef.current = value;
    setProgress(value);
  };

  const goTo = useCallback(
    (nextIndex: number) => {
      progressRef.current = 0;
      setProgress(0);
      // Only the end of the group pauses by itself; a manual pause is kept
      if (finished) {
        setFinished(false);
        setPaused(false);
      }
      setIndex(nextIndex);
      // Restarting the same story keeps its video element, so rewind it
      if (videoRef.current) videoRef.current.currentTime = 0;
    },
    [finished]
  );

  const goNext = useCallback(() => {
    if (index < stories.length - 1) {
      goTo(index + 1);
      return;
    }
    progressRef.current = 1;
    setProgress(1);
    setPaused(true);
    setFinished(true);
  }, [goTo, index, stories.length]);

  const goPrev = () => goTo(Math.max(0, index - 1));

  const togglePlay = () => {
    if (finished) {
      goTo(0);
    } else {
      setPaused((prev) => !prev);
    }
  };

  // Drives the progress bar; stories without a video advance after STORY_DURATION_MS
  useEffect(() => {
    if (paused) return;

    let frame: number;
    const startedAt =
      performance.now() - progressRef.current * STORY_DURATION_MS;
    const tick = (now: number) => {
      if (isVideo) {
        const video = videoRef.current;
        if (video && Number.isFinite(video.duration) && video.duration > 0) {
          updateProgress(video.currentTime / video.duration);
        }
      } else {
        const elapsed = (now - startedAt) / STORY_DURATION_MS;
        if (elapsed >= 1) {
          goNext();
          return;
        }
        updateProgress(elapsed);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [goNext, isVideo, paused]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (paused) {
      video.pause();
      return;
    }
    video.play().catch((e: DOMException) => {
      if (e.name !== "NotAllowedError") return;
      // The browser blocked playback with sound, retry muted
      video.muted = true;
      setMuted(true);
      video.play().catch(() => setPaused(true));
    });
  }, [index, paused]);

  // `muted` is only applied as an attribute on mount, so sync the property
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [index, muted]);

  useEffect(() => {
    overlayRef.current?.focus();
  }, []);

  // Read through a ref so the listener isn't re-attached on every progress frame
  const handleKeyDownRef = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    handleKeyDownRef.current = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowLeft":
          goPrev();
          break;
        case "ArrowRight":
          goNext();
          break;
        case " ":
          togglePlay();
          break;
        case "m":
        case "M":
          setMuted((prev) => !prev);
          break;
        case "Escape":
          if (showShortcuts) setShowShortcuts(false);
          else onClose();
          break;
        default:
          return;
      }
      e.preventDefault();
    };
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Keeps the editor underneath (e.g. arrow keys / Delete) from reacting
      e.stopPropagation();
      handleKeyDownRef.current(e);
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, []);

  return createPortal(
    <StyledPreviewOverlay
      ref={overlayRef}
      role="dialog"
      aria-modal
      aria-label="Story group preview"
      tabIndex={-1}
      data-testid="story-preview"
    >
      <StyledProgressBars>
        {stories.map((s, i) => (
          <StyledProgressBar key={s.id} data-testid="story-preview-progress">
            <StyledProgressFill
              style={{
                transform: `scaleX(${
                  i < index ? 1 : i === index ? progress : 0
                })`,
              }}
            />
          </StyledProgressBar>
        ))}
      </StyledProgressBars>

      <StyledPreviewHeader style={{ width: storyWidth }}>
        <StyledStoryIdentity>
          <StyledAvatar>
            <img src={logo} alt="" />
          </StyledAvatar>
          <span>{story.settings.title.trim() || `Story ${index + 1}`}</span>
        </StyledStoryIdentity>
        <StyledIconButton
          type="button"
          aria-label={muted ? "Unmute" : "Mute"}
          title={
            isVideo ? (muted ? "Unmute" : "Mute") : "This story has no sound"
          }
          disabled={!isVideo}
          onClick={() => setMuted((prev) => !prev)}
        >
          <FontAwesomeIcon icon={muted ? faVolumeXmark : faVolumeHigh} />
        </StyledIconButton>
        <StyledIconButton
          type="button"
          aria-label={finished ? "Replay" : paused ? "Play" : "Pause"}
          title={finished ? "Replay" : paused ? "Play" : "Pause"}
          onClick={togglePlay}
        >
          <FontAwesomeIcon
            icon={finished ? faRotateRight : paused ? faPlay : faPause}
          />
        </StyledIconButton>
      </StyledPreviewHeader>

      <StyledCornerActions>
        <div style={{ position: "relative" }}>
          <StyledIconButton
            type="button"
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts"
            aria-expanded={showShortcuts}
            onClick={() => setShowShortcuts((prev) => !prev)}
          >
            <FontAwesomeIcon icon={faKeyboard} />
          </StyledIconButton>
          {showShortcuts && (
            <StyledShortcuts>
              <dl>
                {SHORTCUTS.map(({ action, keys }) => (
                  <Fragment key={keys}>
                    <dt>{keys}</dt>
                    <dd>{action}</dd>
                  </Fragment>
                ))}
              </dl>
            </StyledShortcuts>
          )}
        </div>
        <StyledIconButton
          type="button"
          aria-label="Close preview"
          title="Close preview"
          onClick={onClose}
        >
          <FontAwesomeIcon icon={faXmark} />
        </StyledIconButton>
      </StyledCornerActions>

      <StyledStage>
        <StyledSideSlot style={{ width: sideSize.width }}>
          {prevStory && (
            <StyledSideStory
              type="button"
              aria-label={`Go to story ${index}`}
              style={sideSize}
              onClick={goPrev}
            >
              <StoryRenderer
                key={prevStory.id}
                story={prevStory}
                device={device}
                scale={sideScale}
              />
            </StyledSideStory>
          )}
        </StyledSideSlot>
        <StyledNavButton
          type="button"
          aria-label="Previous story"
          disabled={!prevStory}
          onClick={goPrev}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </StyledNavButton>

        <StyledActiveStory
          style={{ width: storyWidth, height: storyHeight }}
          data-testid="story-preview-active"
        >
          <StoryRenderer
            key={story.id}
            story={story}
            device={device}
            scale={scale}
            videoRef={videoRef}
            muted={muted}
            onVideoEnded={goNext}
          />
        </StyledActiveStory>

        <StyledNavButton
          type="button"
          aria-label="Next story"
          disabled={!nextStory}
          onClick={goNext}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </StyledNavButton>
        <StyledSideSlot style={{ width: sideSize.width }}>
          {nextStory && (
            <StyledSideStory
              type="button"
              aria-label={`Go to story ${index + 2}`}
              style={sideSize}
              onClick={goNext}
            >
              <StoryRenderer
                key={nextStory.id}
                story={nextStory}
                device={device}
                scale={sideScale}
              />
            </StyledSideStory>
          )}
        </StyledSideSlot>
      </StyledStage>
    </StyledPreviewOverlay>,
    document.body
  );
}
