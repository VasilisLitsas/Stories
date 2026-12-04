import { Colors, EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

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
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  overflow: hidden;
`;

export const StyledDeviceLabel = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border: 1px solid var(${EThemeVariables.BorderColor});
  border-radius: 6px;
  font-size: 12px;
  color: var(${EThemeVariables.HeadingsColor});

  & span {
    padding: 1px 6px;
    border-radius: 4px;
    background-color: var(${EThemeVariables.HoverStateBg});
  }
`;
