import { Colors, EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled, { css } from "styled-components";

export const StyledDeviceFrame = styled.div<{ $active: boolean }>`
  position: relative;
  flex: 0 0 auto;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  cursor: ${({ $active }) => ($active ? "default" : "pointer")};

  /* Drawn above the canvas so the story background doesn't cover it */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    border: 2px solid
      ${({ $active }) =>
        $active ? `var(${EThemeVariables.ActiveBorderColor})` : "transparent"};
    pointer-events: none;
  }

  &:hover::after {
    border-color: var(${EThemeVariables.ActiveBorderColor});
  }
`;

export const StyledDeviceCanvas = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: top left;
  background-color: ${Colors.white};
  overflow: hidden;
`;

// object-fit / object-position come from the story's background media settings
const backgroundMediaStyles = css`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  user-select: none;
`;

export const StyledBackgroundImage = styled.img`
  ${backgroundMediaStyles}
`;

export const StyledBackgroundVideo = styled.video`
  ${backgroundMediaStyles}
`;

// Areas covered by the Story Bar header / swipe-up UI, shown while an element leaves the safe zone
export const StyledUnsafeArea = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  background-color: rgba(128, 128, 128, 0.55);
  pointer-events: none;
`;

// Center guide shown while a dragged element is snapped to the canvas center
export const StyledCenterGuide = styled.div<{
  $orientation: "horizontal" | "vertical";
  $scale: number;
}>`
  position: absolute;
  background-color: #1e90ff;
  pointer-events: none;
  z-index: 1;
  ${({ $orientation, $scale }) =>
    $orientation === "vertical"
      ? `top: 0; bottom: 0; left: 50%; width: ${
          1 / $scale
        }px; transform: translateX(-50%);`
      : `left: 0; right: 0; top: 50%; height: ${
          1 / $scale
        }px; transform: translateY(-50%);`}
`;
