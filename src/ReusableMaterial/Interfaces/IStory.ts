import {
  EStoryElementType,
  ETextAlign,
  ETextVariant,
} from "../Enums/EStoryElementTypes";
import { EDevicePlatforms, EDeviceTypes } from "../Enums/EDeviceTypes";
import {
  EBackgroundPosition,
  EBackgroundSizing,
  EStoryMediaType,
} from "../Enums/EStoryMediaTypes";

export interface IPosition {
  x: number;
  y: number;
}

export interface ISize {
  width: number;
  height: number;
}

export interface IStoryElementBase {
  id: string;
  type: EStoryElementType;
  position: IPosition;
  size: ISize;
  // Degrees clockwise, around the element's center
  rotation: number;
}

export interface ITextStyle {
  fontSize: number;
  fontWeight: number;
  color: string;
  textAlign: ETextAlign;
}

export interface IStoryTextElement extends IStoryElementBase {
  type: EStoryElementType.TEXT;
  variant: ETextVariant;
  text: string;
  style: ITextStyle;
}

export interface IImageStyle {
  radius: number;
}

export interface IStoryImageElement extends IStoryElementBase {
  type: EStoryElementType.IMAGE;
  name: string;
  // Data URL for the demo; will become the uploaded asset URL once a backend exists
  url: string;
  // Natural width / height of the image, kept while resizing
  aspectRatio: number;
  style: IImageStyle;
}

// Extend this union with new element types as they are added
export type TStoryElement = IStoryTextElement | IStoryImageElement;

export interface IDevice {
  type: EDeviceTypes;
  platform: EDevicePlatforms;
  label: string;
  ratioLabel: string;
  width: number;
  height: number;
}

export interface IStoryMediaFile {
  type: EStoryMediaType;
  name: string;
  // Data URL (images) / object URL (videos) for the demo;
  // will become the uploaded asset URL once a backend exists
  url: string;
}

export interface IStoryImageFile extends IStoryMediaFile {
  type: EStoryMediaType.IMAGE;
  aspectRatio: number;
}

export interface IStoryBackgroundMedia extends IStoryMediaFile {
  sizing: EBackgroundSizing;
  position: EBackgroundPosition;
}

export interface IStoryBackground {
  color: string;
  media: IStoryBackgroundMedia | null;
}

export interface IStorySettings {
  isActive: boolean;
  title: string;
  name: string;
  altText: string;
  // ISO strings so the settings serialize cleanly to JSON
  startDate: string | null;
  endDate: string | null;
  background: IStoryBackground;
}

export interface IStory {
  id: string;
  settings: IStorySettings;
  elements: TStoryElement[];
}

// Shape of the payload that will be sent to the backend.
// All stories of a group share the same device so they can be played in sequence.
export interface IStoryGroup {
  device: EDeviceTypes;
  stories: IStory[];
}
