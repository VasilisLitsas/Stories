import { Colors } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const TOP_BAR_HEIGHT = 60;
export const SIDE_BAR_WIDTH = 72;

export const StyledStoryCreationLayout = styled.div`
  display: grid;
  grid-template-rows: ${TOP_BAR_HEIGHT}px minmax(0, 1fr);
  grid-template-columns: ${SIDE_BAR_WIDTH}px minmax(0, 1fr);
  grid-template-areas:
    "topbar topbar"
    "sidebar main";
  width: 100vw;
  height: 100vh;
  overflow: hidden;
`;

export const StyledMainContent = styled.main`
  grid-area: main;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
`;

/* The chrome stays dark in both themes (like the katana sidebar) since the logos are white */
export const StyledTopBar = styled.header`
  grid-area: topbar;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
  background-color: ${Colors.gray90};
  border-bottom: 1px solid ${Colors.gray85};
  z-index: 103;
`;

export const StyledTopBarSection = styled.div<{
  $justify: "flex-start" | "center" | "flex-end";
}>`
  display: flex;
  align-items: center;
  justify-content: ${({ $justify }) => $justify};
  gap: 8px;
  min-width: 0;
`;

export const StyledBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 0px;
  min-width: 0;
  color: ${Colors.gray40};

  & img {
    height: 26px;
  }

  & span {
    font-size: 14px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const StyledTopBarButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid ${Colors.gray70};
  border-radius: 6px;
  background-color: transparent;
  font-size: 13px;
  color: ${Colors.white};
  cursor: pointer;
  transition: background-color 0.2s ease-out;

  &:hover {
    background-color: ${Colors.gray85};
  }

  &:focus-visible {
    outline: 2px dotted ${Colors.gray60};
    outline-offset: 2px;
  }
`;

export const StyledDeviceRatio = styled.span`
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 12px;
  background-color: ${Colors.gray85};
  color: ${Colors.gray40};
`;

export const StyledSideBar = styled.nav`
  grid-area: sidebar;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 0;
  background-color: ${Colors.gray90};
  overflow-y: auto;
  z-index: 104;
`;

export const StyledSideBarItem = styled.div<{ $active: boolean }>`
  & a {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 12px 4px;
    font-size: 11px;
    line-height: 1.2;
    text-align: center;
    text-decoration: none;
    color: ${({ $active }) => ($active ? Colors.white : Colors.gray50)};
    background-color: ${({ $active }) =>
      $active ? Colors.gray85 : "transparent"};
    transition: color 0.2s ease-out, background-color 0.2s ease-out;

    & svg {
      font-size: 18px;
    }

    &:hover {
      text-decoration: none;
      color: ${Colors.white};
    }

    &:focus-visible {
      outline: 2px dotted ${Colors.gray60};
      outline-offset: -4px;
    }
  }
`;
