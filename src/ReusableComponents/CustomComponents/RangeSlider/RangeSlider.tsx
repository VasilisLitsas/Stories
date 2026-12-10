import {
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
  useRef,
} from "react";

import { clamp } from "../../../ReusableMaterial/Functions/storyElements";
import {
  StyledRangeFill,
  StyledRangeHandle,
  StyledRangeSlider,
  StyledRangeTrack,
} from "./RangeSliderStyles";

type THandle = "start" | "end";

interface IProps {
  min: number;
  max: number;
  step: number;
  start: number;
  end: number;
  // Smallest allowed distance between the two handles
  minGap?: number;
  label: string;
  disabled?: boolean;
  formatValue?(value: number): string;
  onChange(start: number, end: number): void;
}

// Two-handle slider. Dragging the track moves the closest handle.
export default function RangeSlider(props: IProps) {
  const {
    disabled,
    end,
    formatValue = String,
    label,
    max,
    min,
    minGap = 0,
    onChange,
    start,
    step,
  } = props;
  const trackRef = useRef<HTMLDivElement>(null);
  const range = max - min || 1;

  const toPercent = (value: number) => ((value - min) / range) * 100;

  const update = (handle: THandle, value: number) => {
    const snapped = Math.round((value - min) / step) * step + min;
    if (handle === "start") {
      onChange(clamp(snapped, min, end - minGap), end);
    } else {
      onChange(start, clamp(snapped, start + minGap, max));
    }
  };

  const valueAtPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect?.width) return min;
    return min + clamp((clientX - rect.left) / rect.width, 0, 1) * range;
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    e.preventDefault();
    const value = valueAtPointer(e.clientX);
    const target = (e.target as HTMLElement).dataset.handle as
      | THandle
      | undefined;
    const handle: THandle =
      target ??
      (Math.abs(value - start) <= Math.abs(value - end) ? "start" : "end");

    (
      e.currentTarget.querySelector(
        `[data-handle="${handle}"]`
      ) as HTMLElement | null
    )?.focus();
    if (!target) update(handle, value);

    const element = e.currentTarget;
    element.setPointerCapture(e.pointerId);
    const handleMove = (moveEvent: PointerEvent) =>
      update(handle, valueAtPointer(moveEvent.clientX));
    const handleUp = () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerup", handleUp);
      element.removeEventListener("pointercancel", handleUp);
    };
    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerup", handleUp);
    element.addEventListener("pointercancel", handleUp);
  };

  const handleKeyDown = (handle: THandle, e: KeyboardEvent) => {
    const value = handle === "start" ? start : end;
    const bigStep = step * 10;
    const next: Record<string, number> = {
      ArrowLeft: value - step,
      ArrowDown: value - step,
      ArrowRight: value + step,
      ArrowUp: value + step,
      PageDown: value - bigStep,
      PageUp: value + bigStep,
      Home: min,
      End: max,
    };
    if (disabled || !(e.key in next)) return;
    e.preventDefault();
    // Keeps the editor from moving the selected element with the arrow keys
    e.stopPropagation();
    update(handle, next[e.key]);
  };

  const renderHandle = (handle: THandle, value: number) => (
    <StyledRangeHandle
      data-handle={handle}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={`${label} ${handle}`}
      aria-valuemin={handle === "start" ? min : start + minGap}
      aria-valuemax={handle === "start" ? end - minGap : max}
      aria-valuenow={value}
      aria-valuetext={formatValue(value)}
      aria-disabled={disabled}
      title={formatValue(value)}
      style={{ left: `${toPercent(value)}%` }}
      onKeyDown={(e) => handleKeyDown(handle, e)}
    />
  );

  return (
    <StyledRangeSlider
      $disabled={disabled}
      role="group"
      aria-label={label}
      onPointerDown={handlePointerDown}
    >
      <StyledRangeTrack ref={trackRef}>
        <StyledRangeFill
          style={{
            left: `${toPercent(start)}%`,
            right: `${100 - toPercent(end)}%`,
          }}
        />
      </StyledRangeTrack>
      {renderHandle("start", start)}
      {renderHandle("end", end)}
    </StyledRangeSlider>
  );
}
