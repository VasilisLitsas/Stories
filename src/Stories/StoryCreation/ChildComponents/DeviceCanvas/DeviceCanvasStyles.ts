import { Colors, EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const StyledCanvasArea = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const StyledDeviceFrame = styled.div`
  position: relative;
  flex: 0 0 auto;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
  overflow: hidden;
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
