import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

import { RANGE_ACCENT_COLOR } from "../../../../ReusableComponents/CustomComponents/RangeSlider/RangeSliderStyles";

export const StyledPlayer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 12px;
  border: 1px solid var(${EThemeVariables.BorderColor});
  border-radius: 10px;
`;

export const StyledPlayerControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const StyledPlayerTime = styled.span`
  flex: 1;
  text-align: center;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: var(${EThemeVariables.FormTextColor});
`;

export const StyledRoundButton = styled.button<{ $filled?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid
    ${({ $filled }) =>
      $filled ? "transparent" : `var(${EThemeVariables.BorderColor})`};
  border-radius: 50%;
  background-color: ${({ $filled }) =>
    $filled ? `var(${EThemeVariables.FormTextColor})` : "transparent"};
  color: ${({ $filled }) =>
    $filled
      ? `var(${EThemeVariables.ContentBg})`
      : `var(${EThemeVariables.FormTextColor})`};
  font-size: 13px;
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${RANGE_ACCENT_COLOR};
    outline-offset: 2px;
  }
`;

export const StyledTimeline = styled.div`
  position: relative;
  height: 20px;
  margin: 0 6px;
  touch-action: none;
  cursor: pointer;
  outline: none;

  &:focus-visible {
    outline: 2px solid ${RANGE_ACCENT_COLOR};
    outline-offset: 2px;
  }
`;

export const StyledTimelineTrack = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 4px;
  border-radius: 2px;
  background-color: var(${EThemeVariables.BorderColor});
  transform: translateY(-50%);
`;

export const StyledTimelineMarker = styled.div`
  position: absolute;
  top: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: ${RANGE_ACCENT_COLOR};
  transform: translate(-50%, -50%);
  pointer-events: none;
`;

export const StyledPlayhead = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  border-radius: 1px;
  background-color: var(${EThemeVariables.FormTextColor});
  transform: translateX(-50%);
  pointer-events: none;
`;

export const StyledDurationHint = styled.p`
  margin: 0;
  font-size: 12px;
  color: var(${EThemeVariables.LabelColor});
`;
