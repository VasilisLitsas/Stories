import {
  ELEMENT_FADE_IN_MS,
  STORY_DURATION_MS,
  TIMING_STEP_MS,
} from "../Constants/storyConstants";
import { EStoryElementType } from "../Enums/EStoryElementTypes";
import { EStoryMediaType } from "../Enums/EStoryMediaTypes";
import { IElementTiming, IStory, TStoryElement } from "../Interfaces/IStory";
import { clamp } from "./storyElements";

// Video stories last as long as their video, every other story STORY_DURATION_MS
export const getStoryDurationMs = (story: IStory) => {
  const { media } = story.settings.background;
  return media?.type === EStoryMediaType.VIDEO && media.durationMs
    ? media.durationMs
    : STORY_DURATION_MS;
};

// Fits a stored timing into the story's duration (it may have changed since)
export const resolveElementTiming = (
  timing: IElementTiming,
  durationMs: number
): { start: number; end: number } => {
  const end =
    timing.endMs === null
      ? durationMs
      : clamp(timing.endMs, TIMING_STEP_MS, durationMs);
  return { start: clamp(timing.startMs, 0, end - TIMING_STEP_MS), end };
};

export const toElementTiming = (
  start: number,
  end: number,
  durationMs: number
): IElementTiming => ({
  startMs: start,
  endMs: end >= durationMs ? null : end,
});

// Fades in from the element's start; hidden before its start and after its end
export const getElementOpacity = (
  timing: IElementTiming,
  timeMs: number,
  durationMs: number
) => {
  const { end, start } = resolveElementTiming(timing, durationMs);
  if (timeMs < start || (end < durationMs && timeMs >= end)) return 0;
  return Math.min(1, (timeMs - start) / ELEMENT_FADE_IN_MS);
};

const ELEMENT_TYPE_LABELS: Record<EStoryElementType, string> = {
  [EStoryElementType.TEXT]: "Text",
  [EStoryElementType.IMAGE]: "Image",
};

// "Text 1", "Image 1", "Text 2"... numbered per type in story order
export const getElementLabels = (elements: TStoryElement[]) => {
  const counts = new Map<EStoryElementType, number>();
  return new Map(
    elements.map((el) => {
      const count = (counts.get(el.type) ?? 0) + 1;
      counts.set(el.type, count);
      return [el.id, `${ELEMENT_TYPE_LABELS[el.type]} ${count}`];
    })
  );
};

const pad = (value: number) => String(value).padStart(2, "0");

// "mm:ss"
export const formatPlaybackTime = (ms: number, round = Math.floor) => {
  const totalSeconds = round(ms / 1000);
  return `${pad(Math.floor(totalSeconds / 60))}:${pad(totalSeconds % 60)}`;
};

export const formatSeconds = (ms: number) => `${(ms / 1000).toFixed(1)}s`;
