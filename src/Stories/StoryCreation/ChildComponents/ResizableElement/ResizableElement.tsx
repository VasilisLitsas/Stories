import {
  PointerEvent as ReactPointerEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { MIN_ELEMENT_SIZE } from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  clamp,
  snapToCenter,
} from "../../../../ReusableMaterial/Functions/storyElements";
import {
  IDevice,
  IPosition,
  ISize,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import { EResizeHandle } from "./EResizeHandle";
import {
  StyledResizableElement,
  StyledResizeHandle,
} from "./ResizableElementStyles";

interface IProps {
  position: IPosition;
  size: ISize;
  rotation: number;
  // When set, the element can only be resized from its corners, keeping this ratio
  aspectRatio?: number;
  device: IDevice;
  scale: number;
  selected: boolean;
  label: string;
  onSelect(): void;
  onChange(position: IPosition, size: ISize): void;
  onInteractionChange?(interacting: boolean): void;
  onSnapChange?(snap: ICenterSnap): void;
  children: ReactNode;
}

// x: element centered horizontally, y: element centered vertically
export interface ICenterSnap {
  x: boolean;
  y: boolean;
}

export const NO_SNAP: ICenterSnap = { x: false, y: false };

interface IInteraction {
  handle: EResizeHandle | null; // null means the element is being moved
  pointerStart: IPosition;
  startPosition: IPosition;
  startSize: ISize;
}

const CORNER_HANDLES = [
  EResizeHandle.NE,
  EResizeHandle.NW,
  EResizeHandle.SE,
  EResizeHandle.SW,
];

const computeResize = (
  { handle, startPosition, startSize }: IInteraction,
  dx: number,
  dy: number,
  device: IDevice,
  keepAspectRatio: boolean
): { position: IPosition; size: ISize } => {
  let { x, y } = startPosition;
  let { height, width } = startSize;
  const right = startPosition.x + startSize.width;
  const bottom = startPosition.y + startSize.height;

  if (keepAspectRatio && handle) {
    // Scale by whichever axis was dragged further, within the device and min size
    const east = handle.includes("e");
    const south = handle.includes("s");
    const scaleX = (startSize.width + (east ? dx : -dx)) / startSize.width;
    const scaleY = (startSize.height + (south ? dy : -dy)) / startSize.height;
    const scaleFactor = clamp(
      Math.max(scaleX, scaleY),
      Math.max(
        MIN_ELEMENT_SIZE.width / startSize.width,
        MIN_ELEMENT_SIZE.height / startSize.height
      ),
      Math.min(
        (east ? device.width - startPosition.x : right) / startSize.width,
        (south ? device.height - startPosition.y : bottom) / startSize.height
      )
    );
    width = startSize.width * scaleFactor;
    height = startSize.height * scaleFactor;
    if (!east) x = right - width;
    if (!south) y = bottom - height;
  } else {
    if (handle?.includes("e")) {
      width = clamp(
        startSize.width + dx,
        MIN_ELEMENT_SIZE.width,
        device.width - x
      );
    }
    if (handle?.includes("w")) {
      x = clamp(startPosition.x + dx, 0, right - MIN_ELEMENT_SIZE.width);
      width = right - x;
    }
    if (handle?.includes("s")) {
      height = clamp(
        startSize.height + dy,
        MIN_ELEMENT_SIZE.height,
        device.height - y
      );
    }
    if (handle?.includes("n")) {
      y = clamp(startPosition.y + dy, 0, bottom - MIN_ELEMENT_SIZE.height);
      height = bottom - y;
    }
  }

  return {
    position: { x: Math.round(x), y: Math.round(y) },
    size: { width: Math.round(width), height: Math.round(height) },
  };
};

// Resizes a rotated element: the pointer delta is mapped into the element's
// own (unrotated) axes, then the element is shifted so the edge / corner
// opposite to the dragged handle stays in place on screen.
const computeRotatedResize = (
  interaction: IInteraction,
  dx: number,
  dy: number,
  device: IDevice,
  keepAspectRatio: boolean,
  rotation: number
): { position: IPosition; size: ISize } => {
  if (!rotation) {
    return computeResize(interaction, dx, dy, device, keepAspectRatio);
  }

  const radians = (rotation * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const next = computeResize(
    interaction,
    dx * cos + dy * sin,
    -dx * sin + dy * cos,
    device,
    keepAspectRatio
  );

  const { startPosition, startSize } = interaction;
  const centerShiftX =
    next.position.x +
    next.size.width / 2 -
    (startPosition.x + startSize.width / 2);
  const centerShiftY =
    next.position.y +
    next.size.height / 2 -
    (startPosition.y + startSize.height / 2);

  return {
    size: next.size,
    position: {
      x: Math.round(
        startPosition.x +
          startSize.width / 2 +
          centerShiftX * cos -
          centerShiftY * sin -
          next.size.width / 2
      ),
      y: Math.round(
        startPosition.y +
          startSize.height / 2 +
          centerShiftX * sin +
          centerShiftY * cos -
          next.size.height / 2
      ),
    },
  };
};

export default function ResizableElement(props: IProps) {
  const {
    aspectRatio,
    children,
    device,
    label,
    onChange,
    onInteractionChange,
    onSelect,
    onSnapChange,
    position,
    rotation,
    scale,
    selected,
    size,
  } = props;

  const [interaction, setInteraction] = useState<IInteraction | null>(null);
  const onChangeRef = useRef(onChange);
  const onInteractionChangeRef = useRef(onInteractionChange);
  const onSnapChangeRef = useRef(onSnapChange);
  const snappedRef = useRef<ICenterSnap>(NO_SNAP);
  const isInteracting = interaction !== null;
  const keepAspectRatio = aspectRatio !== undefined;
  const handles = keepAspectRatio
    ? CORNER_HANDLES
    : Object.values(EResizeHandle);

  useEffect(() => {
    onChangeRef.current = onChange;
    onInteractionChangeRef.current = onInteractionChange;
    onSnapChangeRef.current = onSnapChange;
  }, [onChange, onInteractionChange, onSnapChange]);

  useEffect(() => {
    onInteractionChangeRef.current?.(isInteracting);
  }, [isInteracting]);

  useEffect(() => {
    if (!interaction) return;

    const updateSnap = (next: ICenterSnap) => {
      const prev = snappedRef.current;
      snappedRef.current = next;
      if (prev.x !== next.x || prev.y !== next.y) {
        onSnapChangeRef.current?.(next);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const dx = (e.clientX - interaction.pointerStart.x) / scale;
      const dy = (e.clientY - interaction.pointerStart.y) / scale;

      if (interaction.handle) {
        const next = computeRotatedResize(
          interaction,
          dx,
          dy,
          device,
          keepAspectRatio,
          rotation
        );
        onChangeRef.current(next.position, next.size);
        return;
      }

      const { height, width } = interaction.startSize;
      const snapX = snapToCenter(
        Math.round(
          clamp(interaction.startPosition.x + dx, 0, device.width - width)
        ),
        width,
        device.width,
        snappedRef.current.x
      );
      const snapY = snapToCenter(
        Math.round(
          clamp(interaction.startPosition.y + dy, 0, device.height - height)
        ),
        height,
        device.height,
        snappedRef.current.y
      );
      updateSnap({ x: snapX.snapped, y: snapY.snapped });

      onChangeRef.current(
        { x: snapX.value, y: snapY.value },
        interaction.startSize
      );
    };

    const handlePointerUp = () => {
      updateSnap(NO_SNAP);
      setInteraction(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [interaction, scale, device, keepAspectRatio, rotation]);

  const startInteraction = (
    e: ReactPointerEvent,
    handle: EResizeHandle | null
  ) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    onSelect();
    snappedRef.current = NO_SNAP;
    setInteraction({
      handle,
      pointerStart: { x: e.clientX, y: e.clientY },
      startPosition: position,
      startSize: size,
    });
  };

  return (
    <StyledResizableElement
      $selected={selected}
      role="button"
      aria-label={label}
      aria-pressed={selected}
      tabIndex={0}
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        transform: rotation ? `rotate(${rotation}deg)` : undefined,
      }}
      onPointerDown={(e) => startInteraction(e, null)}
      onFocus={onSelect}
    >
      {children}
      {selected &&
        handles.map((handle) => (
          <StyledResizeHandle
            key={handle}
            $handle={handle}
            $scale={scale}
            onPointerDown={(e) => startInteraction(e, handle)}
          />
        ))}
    </StyledResizableElement>
  );
}
