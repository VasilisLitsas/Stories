import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

// Matches the katana top bar height
const TOP_BAR_HEIGHT = 70;
// Matches the katana SideModal min-width
export const RIGHT_SIDE_MODAL_WIDTH = 400;

export const StyledStoryCreation = styled.div`
  display: flex;
  width: 100%;
  height: calc(100vh - ${TOP_BAR_HEIGHT}px);
  overflow: hidden;
  background-color: var(${EThemeVariables.BodyBg});
`;

export const StyledWorkspace = styled.div<{ $rightOffset: number }>`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px ${({ $rightOffset }) => $rightOffset + 16}px 0 16px;
  transition: padding-right 150ms ease-out;
`;
