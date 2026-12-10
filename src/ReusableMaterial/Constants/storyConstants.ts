import { EDevicePlatforms, EDeviceTypes } from "../Enums/EDeviceTypes";
import { ETextAlign, ETextVariant } from "../Enums/EStoryElementTypes";
import {
  EBackgroundPosition,
  EBackgroundSizing,
} from "../Enums/EStoryMediaTypes";
import {
  IDevice,
  ISize,
  IStorySettings,
  ITextStyle,
} from "../Interfaces/IStory";

const DEVICE_WIDTH = 360;

// Heights follow each device's 9:N aspect ratio for the shared width
export const DEVICES: Record<EDeviceTypes, IDevice> = {
  [EDeviceTypes.IOS_SMALL]: {
    type: EDeviceTypes.IOS_SMALL,
    platform: EDevicePlatforms.IOS,
    label: "Small Device",
    ratioLabel: "9:16",
    width: DEVICE_WIDTH,
    height: 640,
  },
  [EDeviceTypes.IOS_LARGE]: {
    type: EDeviceTypes.IOS_LARGE,
    platform: EDevicePlatforms.IOS,
    label: "Large Device",
    ratioLabel: "9:19.5",
    width: DEVICE_WIDTH,
    height: 780,
  },
  [EDeviceTypes.ANDROID_SMALL]: {
    type: EDeviceTypes.ANDROID_SMALL,
    platform: EDevicePlatforms.ANDROID,
    label: "Small Device",
    ratioLabel: "9:16",
    width: DEVICE_WIDTH,
    height: 640,
  },
  [EDeviceTypes.ANDROID_MEDIUM]: {
    type: EDeviceTypes.ANDROID_MEDIUM,
    platform: EDevicePlatforms.ANDROID,
    label: "Medium Device",
    ratioLabel: "9:18",
    width: DEVICE_WIDTH,
    height: 720,
  },
  [EDeviceTypes.ANDROID_LARGE]: {
    type: EDeviceTypes.ANDROID_LARGE,
    platform: EDevicePlatforms.ANDROID,
    label: "Large Device",
    ratioLabel: "9:20",
    width: DEVICE_WIDTH,
    height: 800,
  },
};

export const DEFAULT_DEVICE = EDeviceTypes.IOS_SMALL;

// Storyly design guide, measured on a 1080x2160 creative: the Story Bar header
// covers ~250px at the top and the swipe-up area ~460px at the bottom.
// https://docs.storyly.io/docs/story-design-guide
export const SAFE_ZONE_INSETS = {
  top: 250 / 2160,
  bottom: 460 / 2160,
};

export const MIN_ELEMENT_SIZE: ISize = { width: 40, height: 24 };

export const NEW_ELEMENT_CASCADE_OFFSET = 16;

// New image elements are fitted inside this box, keeping their aspect ratio
export const NEW_IMAGE_ELEMENT_MAX_SIZE: ISize = { width: 240, height: 320 };

// Canvas px. An element snaps once its center is within `threshold` of the
// canvas center and stays locked until dragged more than `release` away.
export const CENTER_SNAP = {
  threshold: 6,
  release: 16,
};

interface ITextPreset {
  label: string;
  text: string;
  size: ISize;
  style: ITextStyle;
}

export const TEXT_PRESETS: Record<ETextVariant, ITextPreset> = {
  [ETextVariant.TITLE]: {
    label: "Add a title",
    text: "Add a Title",
    size: { width: 280, height: 48 },
    style: {
      fontSize: 28,
      fontWeight: 700,
      color: "#000000",
      textAlign: ETextAlign.CENTER,
    },
  },
  [ETextVariant.SUBTITLE]: {
    label: "Add a subtitle",
    text: "Add a Subtitle",
    size: { width: 260, height: 36 },
    style: {
      fontSize: 20,
      fontWeight: 600,
      color: "#000000",
      textAlign: ETextAlign.CENTER,
    },
  },
  [ETextVariant.BODY]: {
    label: "Add body text",
    text: "Add some body text",
    size: { width: 260, height: 60 },
    style: {
      fontSize: 16,
      fontWeight: 400,
      color: "#000000",
      textAlign: ETextAlign.CENTER,
    },
  },
};

export const FONT_WEIGHT_OPTIONS = [
  { text: "Light", value: 300 },
  { text: "Regular", value: 400 },
  { text: "Medium", value: 500 },
  { text: "Semi Bold", value: 600 },
  { text: "Bold", value: 700 },
  { text: "Black", value: 900 },
];

export const DEFAULT_BACKGROUND_COLOR = "#FFFFFF";

// How long a story without a background video is shown in the preview;
// video stories last as long as their video
export const STORY_DURATION_MS = 7000;

// Element timings snap to this step, which is also their shortest visible time
export const TIMING_STEP_MS = 100;

export const ELEMENT_FADE_IN_MS = 400;

// Applied every time new background media is uploaded
export const DEFAULT_BACKGROUND_MEDIA_LAYOUT = {
  sizing: EBackgroundSizing.FIT,
  position: EBackgroundPosition.CENTER,
};

export const BACKGROUND_SIZING_LABELS: Record<EBackgroundSizing, string> = {
  [EBackgroundSizing.FIT]: "Fit",
  [EBackgroundSizing.FILL]: "Fill",
};

// Ordered row by row, like the 3x3 grid they represent
export const BACKGROUND_POSITION_OPTIONS = [
  { text: "Top Left", value: EBackgroundPosition.TOP_LEFT },
  { text: "Top Center", value: EBackgroundPosition.TOP_CENTER },
  { text: "Top Right", value: EBackgroundPosition.TOP_RIGHT },
  { text: "Left", value: EBackgroundPosition.LEFT },
  { text: "Center", value: EBackgroundPosition.CENTER },
  { text: "Right", value: EBackgroundPosition.RIGHT },
  { text: "Bottom Left", value: EBackgroundPosition.BOTTOM_LEFT },
  { text: "Bottom Center", value: EBackgroundPosition.BOTTOM_CENTER },
  { text: "Bottom Right", value: EBackgroundPosition.BOTTOM_RIGHT },
];

const MB = 1024 * 1024;

// Upload rules for story background media (dimensions / ratio are only recommendations)
export const STORY_MEDIA_RULES = {
  image: {
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/gif"],
    extensions: [".png", ".jpg", ".jpeg", ".webp", ".gif"],
    maxGifSize: 8 * MB,
    // Image elements are smaller than backgrounds, so GIFs are capped lower
    maxElementGifSize: 3 * MB,
  },
  video: {
    // .mov files are reported as video/quicktime
    mimeTypes: ["video/mp4", "video/quicktime"],
    extensions: [".mp4", ".mov"],
    maxSize: 128 * MB,
    maxDurationSeconds: 20 * 60,
  },
};

export const ACCEPTED_STORY_VIDEO_TYPES = [
  ...STORY_MEDIA_RULES.video.mimeTypes,
  ...STORY_MEDIA_RULES.video.extensions,
].join(",");

export const ACCEPTED_STORY_IMAGE_TYPES = [
  ...STORY_MEDIA_RULES.image.mimeTypes,
  ...STORY_MEDIA_RULES.image.extensions,
].join(",");

export const ACCEPTED_STORY_MEDIA_TYPES = [
  ...STORY_MEDIA_RULES.image.mimeTypes,
  ...STORY_MEDIA_RULES.image.extensions,
  ...STORY_MEDIA_RULES.video.mimeTypes,
  ...STORY_MEDIA_RULES.video.extensions,
].join(",");

export const createDefaultStorySettings = (): IStorySettings => ({
  isActive: true,
  title: "",
  name: "",
  altText: "",
  startDate: new Date().toISOString(),
  endDate: null,
  background: {
    color: DEFAULT_BACKGROUND_COLOR,
    media: null,
  },
});
