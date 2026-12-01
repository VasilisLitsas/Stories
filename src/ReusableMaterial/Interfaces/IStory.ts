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

// Shape of the story payload that will be sent to the backend
export interface IStory {
  device: EDeviceTypes;
  elements: TStoryElement[];
}
