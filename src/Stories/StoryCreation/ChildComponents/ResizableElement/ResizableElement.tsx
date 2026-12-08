import {
  PointerEvent as ReactPointerEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { MIN_ELEMENT_SIZE } from "../../../../ReusableMaterial/Constants/storyConstants";
import { clamp } from "../../../../ReusableMaterial/Functions/storyElements";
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
  device: IDevice;
  scale: number;
  selected: boolean;
  label: string;
  onSelect(): void;
  onChange(position: IPosition, size: ISize): void;
  onInteractionChange?(interacting: boolean): void;
  children: ReactNode;
}

interface IInteraction {
  handle: EResizeHandle | null; // null means the element is being moved
  pointerStart: IPosition;
  startPosition: IPosition;
  startSize: ISize;
}

const computeResize = (
  { handle, startPosition, startSize }: IInteraction,
  dx: number,
  dy: number,
  device: IDevice
): { position: IPosition; size: ISize } => {
  let { x, y } = startPosition;
  let { height, width } = startSize;
  const right = startPosition.x + startSize.width;
  const bottom = startPosition.y + startSize.height;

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

  return {
    position: { x: Math.round(x), y: Math.round(y) },
    size: { width: Math.round(width), height: Math.round(height) },
  };
};

export default function ResizableElement(props: IProps) {
  const {
    children,
    device,
    label,
    onChange,
    onInteractionChange,
    onSelect,
    position,
    scale,
    selected,
    size,
  } = props;

  const [interaction, setInteraction] = useState<IInteraction | null>(null);
  const onChangeRef = useRef(onChange);
  const onInteractionChangeRef = useRef(onInteractionChange);
  const isInteracting = interaction !== null;

  useEffect(() => {
    onChangeRef.current = onChange;
    onInteractionChangeRef.current = onInteractionChange;
  }, [onChange, onInteractionChange]);

  useEffect(() => {
    onInteractionChangeRef.current?.(isInteracting);
  }, [isInteracting]);

  useEffect(() => {
    if (!interaction) return;

    const handlePointerMove = (e: PointerEvent) => {
      const dx = (e.clientX - interaction.pointerStart.x) / scale;
      const dy = (e.clientY - interaction.pointerStart.y) / scale;

      if (interaction.handle) {
        const next = computeResize(interaction, dx, dy, device);
        onChangeRef.current(next.position, next.size);
        return;
      }

      onChangeRef.current(
        {
          x: Math.round(
            clamp(
              interaction.startPosition.x + dx,
              0,
              device.width - interaction.startSize.width
            )
          ),
          y: Math.round(
            clamp(
              interaction.startPosition.y + dy,
              0,
              device.height - interaction.startSize.height
            )
          ),
        },
        interaction.startSize
      );
    };

    const handlePointerUp = () => setInteraction(null);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [interaction, scale, device]);

  const startInteraction = (
    e: ReactPointerEvent,
    handle: EResizeHandle | null
  ) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    onSelect();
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
      }}
      onPointerDown={(e) => startInteraction(e, null)}
      onFocus={onSelect}
    >
      {children}
      {selected &&
        Object.values(EResizeHandle).map((handle) => (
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
