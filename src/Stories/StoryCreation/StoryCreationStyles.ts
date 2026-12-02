import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

// Matches the katana top bar height
const TOP_BAR_HEIGHT = 70;
// Matches the katana SideModal min-width
export const RIGHT_SIDE_MODAL_WIDTH = 400;

export const StyledStoryCreation = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  height: calc(100vh - ${TOP_BAR_HEIGHT}px);
  overflow: hidden;
  background-color: var(${EThemeVariables.BodyBg});
`;

// Portal target for the right side modals (katana SideModal `appendTo`)
export const StyledRightSideModalContainer = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: ${RIGHT_SIDE_MODAL_WIDTH}px;
  /* Makes this the containing block of the SideModal's position: fixed elements */
  transform: translateZ(0);

  /* portal wrapper > backdrop > dialog: fit the container instead of 100vh */
  & > div > div {
    bottom: 0;
  }

  & > div > div > div {
    height: 100%;
  }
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
