import {
  EStoryElementType,
  ETextAlign,
  ETextVariant,
} from "../Enums/EStoryElementTypes";
import { EDeviceTypes } from "../Enums/EDeviceTypes";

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

// Extend this union with new element types (e.g. media) as they are added
export type TStoryElement = IStoryTextElement;

export interface IDevice {
  type: EDeviceTypes;
  label: string;
  ratioLabel: string;
  width: number;
  height: number;
}

export interface IStoryBackgroundImage {
  name: string;
  // Data URL for the demo; will become the uploaded asset URL once a backend exists
  url: string;
}

export interface IStoryBackground {
  color: string;
  image: IStoryBackgroundImage | null;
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

// Shape of the story payload that will be sent to the backend
export interface IStory {
  device: EDeviceTypes;
  settings: IStorySettings;
  elements: TStoryElement[];
}
