import {
  MIN_ELEMENT_SIZE,
  NEW_ELEMENT_CASCADE_OFFSET,
  TEXT_PRESETS,
} from "../Constants/storyConstants";
import { EStoryElementType, ETextVariant } from "../Enums/EStoryElementTypes";
import {
  IDevice,
  IPosition,
  ISize,
  IStoryTextElement,
  TStoryElement,
} from "../Interfaces/IStory";

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

export const createTextElement = (
  variant: ETextVariant,
  device: IDevice,
  existingElements: TStoryElement[]
): IStoryTextElement => {
  const preset = TEXT_PRESETS[variant];
  const position: IPosition = {
    x: Math.round((device.width - preset.size.width) / 2),
    y: Math.round((device.height - preset.size.height) / 2),
  };

  // Cascade new elements so they don't stack exactly on top of each other
  while (
    existingElements.some(
      (el) => el.position.x === position.x && el.position.y === position.y
    ) &&
    position.y + preset.size.height + NEW_ELEMENT_CASCADE_OFFSET <=
      device.height
  ) {
    position.x += NEW_ELEMENT_CASCADE_OFFSET;
    position.y += NEW_ELEMENT_CASCADE_OFFSET;
  }

  return {
    id: crypto.randomUUID(),
    type: EStoryElementType.TEXT,
    variant,
    text: preset.text,
    position,
    size: { ...preset.size },
    style: { ...preset.style },
  };
};

// Keeps an element inside the device bounds
export const constrainToDevice = (
  position: IPosition,
  size: ISize,
  device: IDevice
): { position: IPosition; size: ISize } => {
  const width = clamp(size.width, MIN_ELEMENT_SIZE.width, device.width);
  const height = clamp(size.height, MIN_ELEMENT_SIZE.height, device.height);

  return {
    size: { width, height },
    position: {
      x: clamp(position.x, 0, device.width - width),
      y: clamp(position.y, 0, device.height - height),
    },
  };
};
