import {
  DEFAULT_BACKGROUND_MEDIA_LAYOUT,
  STORY_MEDIA_RULES,
} from "../Constants/storyConstants";
import { EStoryMediaType } from "../Enums/EStoryMediaTypes";
import { IStoryBackgroundMedia } from "../Interfaces/IStory";
import { readFileAsDataUrl } from "./storyElements";

const matchesRule = (
  file: File,
  rule: { mimeTypes: string[]; extensions: string[] }
) => {
  const name = file.name.toLowerCase();
  // Some browsers report an empty MIME type (e.g. for .mov), so fall back to the extension
  return file.type
    ? rule.mimeTypes.includes(file.type)
    : rule.extensions.some((ext) => name.endsWith(ext));
};

export const getStoryMediaType = (file: File): EStoryMediaType | null => {
  if (matchesRule(file, STORY_MEDIA_RULES.image)) return EStoryMediaType.IMAGE;
  if (matchesRule(file, STORY_MEDIA_RULES.video)) return EStoryMediaType.VIDEO;
  return null;
};

const readVideoDuration = (url: string): Promise<number> =>
  new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => resolve(video.duration);
    video.onerror = () => reject(video.error);
    video.src = url;
  });

const formatMb = (bytes: number) => `${Math.round(bytes / (1024 * 1024))}MB`;

// Resolves to the background media, or rejects with a user facing message
export const createStoryBackgroundMedia = async (
  file: File
): Promise<IStoryBackgroundMedia> => {
  const type = getStoryMediaType(file);

  if (type === EStoryMediaType.IMAGE) {
    const { maxGifSize } = STORY_MEDIA_RULES.image;
    const isGif =
      file.type === "image/gif" || file.name.toLowerCase().endsWith(".gif");
    if (isGif && file.size > maxGifSize) {
      throw new Error(
        `GIF images can't be larger than ${formatMb(maxGifSize)}.`
      );
    }
    return {
      ...DEFAULT_BACKGROUND_MEDIA_LAYOUT,
      type,
      name: file.name,
      url: await readFileAsDataUrl(file),
    };
  }

  if (type === EStoryMediaType.VIDEO) {
    const { maxDurationSeconds, maxSize } = STORY_MEDIA_RULES.video;
    if (file.size > maxSize) {
      throw new Error(`Videos can't be larger than ${formatMb(maxSize)}.`);
    }

    // Object URL instead of a data URL, videos can be too large to inline
    const url = URL.createObjectURL(file);
    let duration: number;
    try {
      duration = await readVideoDuration(url);
    } catch {
      URL.revokeObjectURL(url);
      throw new Error("This video can't be played. Try another .mp4 or .mov.");
    }
    if (Number.isFinite(duration) && duration > maxDurationSeconds) {
      URL.revokeObjectURL(url);
      throw new Error(
        `Videos can't be longer than ${maxDurationSeconds / 60} minutes.`
      );
    }
    return { ...DEFAULT_BACKGROUND_MEDIA_LAYOUT, type, name: file.name, url };
  }

  throw new Error(
    "Unsupported file type. Use PNG, JPEG, WEBP, GIF, .mp4 or .mov."
  );
};
