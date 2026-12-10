import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const RANGE_ACCENT_COLOR = "#22d3ee";

export const StyledRangeSlider = styled.div<{ $disabled?: boolean }>`
  position: relative;
  height: 20px;
  margin: 0 8px;
  touch-action: none;
  cursor: ${({ $disabled }) => ($disabled ? "default" : "pointer")};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
`;

export const StyledRangeTrack = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 4px;
  border-radius: 2px;
  background-color: var(${EThemeVariables.BorderColor});
  transform: translateY(-50%);
`;

export const StyledRangeFill = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: inherit;
  background-color: ${RANGE_ACCENT_COLOR};
`;

export const StyledRangeHandle = styled.div`
  position: absolute;
  top: 50%;
  width: 14px;
  height: 14px;
  box-sizing: border-box;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 50%;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  transform: translate(-50%, -50%);
  cursor: grab;
  outline: none;

  &:focus-visible {
    box-shadow: 0 0 0 3px ${RANGE_ACCENT_COLOR}80;
  }

  &:active {
    cursor: grabbing;
  }
`;
