import {
  CENTER_SNAP,
  MIN_ELEMENT_SIZE,
  SAFE_ZONE_INSETS,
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

// Snaps an element's center to the canvas center along one axis.
// Uses a larger release distance while snapped so the element doesn't
// immediately leave the center when the user keeps dragging.
export const snapToCenter = (
  start: number,
  elementSize: number,
  canvasSize: number,
  wasSnapped: boolean
): { value: number; snapped: boolean } => {
  const centered = Math.round((canvasSize - elementSize) / 2);
  const limit = wasSnapped ? CENTER_SNAP.release : CENTER_SNAP.threshold;

  return Math.abs(start - centered) <= limit
    ? { value: centered, snapped: true }
    : { value: start, snapped: false };
};

// Pixel bounds of the area that isn't covered by the Story Bar UI
export const getSafeZone = (device: IDevice) => ({
  top: Math.round(device.height * SAFE_ZONE_INSETS.top),
  bottom: Math.round(device.height * (1 - SAFE_ZONE_INSETS.bottom)),
});

export const isOutsideSafeZone = (
  { y }: IPosition,
  { height }: ISize,
  device: IDevice
) => {
  const safeZone = getSafeZone(device);
  return y < safeZone.top || y + height > safeZone.bottom;
};

// Kendo's ColorPicker emits "rgba(r, g, b, a)"; the story stores "#RRGGBB"
export const colorToHex = (color: string): string => {
  if (color.startsWith("#")) return color.toUpperCase();

  const channels = color.match(/\d+(\.\d+)?/g);
  if (!channels || channels.length < 3) return color;

  return `#${channels
    .slice(0, 3)
    .map((channel) => Math.round(Number(channel)).toString(16).padStart(2, "0"))
    .join("")}`.toUpperCase();
};

export const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
