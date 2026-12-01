import { EDeviceTypes } from "../Enums/EDeviceTypes";
import { ETextAlign, ETextVariant } from "../Enums/EStoryElementTypes";
import {
  IDevice,
  ISize,
  IStorySettings,
  ITextStyle,
} from "../Interfaces/IStory";

export const DEVICES: Record<EDeviceTypes, IDevice> = {
  [EDeviceTypes.SMALL]: {
    type: EDeviceTypes.SMALL,
    label: "Small Device",
    ratioLabel: "9:16",
    width: 360,
    height: 640,
  },
};

export const MIN_ELEMENT_SIZE: ISize = { width: 40, height: 24 };

export const NEW_ELEMENT_CASCADE_OFFSET = 16;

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

export const ACCEPTED_BACKGROUND_IMAGE_TYPES =
  "image/png,image/jpeg,image/gif,image/webp";

export const createDefaultStorySettings = (): IStorySettings => ({
  isActive: true,
  title: "",
  name: "",
  altText: "",
  startDate: new Date().toISOString(),
  endDate: null,
  background: {
    color: DEFAULT_BACKGROUND_COLOR,
    image: null,
  },
});
