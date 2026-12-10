import {
  CENTER_SNAP,
  MIN_ELEMENT_SIZE,
  SAFE_ZONE_INSETS,
  NEW_ELEMENT_CASCADE_OFFSET,
  NEW_IMAGE_ELEMENT_MAX_SIZE,
  TEXT_PRESETS,
} from "../Constants/storyConstants";
import { EStoryElementType, ETextVariant } from "../Enums/EStoryElementTypes";
import {
  IDevice,
  IElementTiming,
  IPosition,
  ISize,
  IStoryImageElement,
  IStoryImageFile,
  IStoryTextElement,
  TStoryElement,
} from "../Interfaces/IStory";

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

const DEFAULT_ELEMENT_TIMING: IElementTiming = { startMs: 0, endMs: null };

// Centers a new element, cascading it so it doesn't stack exactly on top of another
const getNewElementPosition = (
  size: ISize,
  device: IDevice,
  existingElements: TStoryElement[]
): IPosition => {
  const position: IPosition = {
    x: Math.round((device.width - size.width) / 2),
    y: Math.round((device.height - size.height) / 2),
  };

  while (
    existingElements.some(
      (el) => el.position.x === position.x && el.position.y === position.y
    ) &&
    position.y + size.height + NEW_ELEMENT_CASCADE_OFFSET <= device.height
  ) {
    position.x += NEW_ELEMENT_CASCADE_OFFSET;
    position.y += NEW_ELEMENT_CASCADE_OFFSET;
  }

  return position;
};

export const createTextElement = (
  variant: ETextVariant,
  device: IDevice,
  existingElements: TStoryElement[]
): IStoryTextElement => {
  const preset = TEXT_PRESETS[variant];

  return {
    id: crypto.randomUUID(),
    type: EStoryElementType.TEXT,
    variant,
    text: preset.text,
    position: getNewElementPosition(preset.size, device, existingElements),
    size: { ...preset.size },
    rotation: 0,
    timing: { ...DEFAULT_ELEMENT_TIMING },
    style: { ...preset.style },
  };
};

// Largest size with the given aspect ratio that fits inside `bounds`
export const fitAspectRatio = (aspectRatio: number, bounds: ISize): ISize => {
  const width = Math.min(bounds.width, bounds.height * aspectRatio);
  return {
    width: Math.max(1, Math.round(width)),
    height: Math.max(1, Math.round(width / aspectRatio)),
  };
};

export const createImageElement = (
  image: IStoryImageFile,
  device: IDevice,
  existingElements: TStoryElement[]
): IStoryImageElement => {
  const size = fitAspectRatio(image.aspectRatio, {
    width: Math.min(NEW_IMAGE_ELEMENT_MAX_SIZE.width, device.width),
    height: Math.min(NEW_IMAGE_ELEMENT_MAX_SIZE.height, device.height),
  });

  return {
    id: crypto.randomUUID(),
    type: EStoryElementType.IMAGE,
    name: image.name,
    url: image.url,
    aspectRatio: image.aspectRatio,
    position: getNewElementPosition(size, device, existingElements),
    size,
    rotation: 0,
    timing: { ...DEFAULT_ELEMENT_TIMING },
    style: { radius: 0 },
  };
};

// Elements whose size must keep a fixed width / height ratio
export const getElementAspectRatio = (
  element: TStoryElement
): number | undefined =>
  element.type === EStoryElementType.IMAGE ? element.aspectRatio : undefined;

// Keeps an element inside the device bounds.
// With an aspect ratio, oversized elements are scaled down uniformly.
export const constrainToDevice = (
  position: IPosition,
  size: ISize,
  device: IDevice,
  aspectRatio?: number
): { position: IPosition; size: ISize } => {
  let { height, width } = size;
  if (aspectRatio) {
    const scale = Math.min(1, device.width / width, device.height / height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }
  width = clamp(width, MIN_ELEMENT_SIZE.width, device.width);
  height = clamp(height, MIN_ELEMENT_SIZE.height, device.height);

  return {
    size: { width, height },
    position: {
      x: clamp(position.x, 0, device.width - width),
      y: clamp(position.y, 0, device.height - height),
    },
  };
};

// Maps any angle to [0, 360)
export const normalizeRotation = (degrees: number) =>
  ((Math.round(degrees) % 360) + 360) % 360;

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
