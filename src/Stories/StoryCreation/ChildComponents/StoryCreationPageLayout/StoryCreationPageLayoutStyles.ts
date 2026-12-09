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

export const StyledDeviceDropdown = styled.div`
  position: relative;

  & > button > svg {
    font-size: 11px;
    color: ${Colors.gray40};
  }
`;

export const StyledDeviceMenu = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  min-width: 200px;
  padding: 4px 0;
  border: 1px solid ${Colors.gray70};
  border-radius: 8px;
  background-color: ${Colors.gray90};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  z-index: 105;
`;

export const StyledDeviceMenuGroup = styled.div`
  padding: 6px 0;

  & + & {
    border-top: 1px solid ${Colors.gray70};
  }
`;

export const StyledDeviceMenuGroupLabel = styled.div`
  padding: 4px 14px 6px;
  font-size: 12px;
  color: ${Colors.gray50};
`;

export const StyledDeviceMenuOption = styled.button<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 7px 14px;
  border: none;
  background-color: ${({ $selected }) =>
    $selected ? Colors.gray85 : "transparent"};
  font-size: 13px;
  text-align: left;
  color: ${Colors.white};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background-color: ${Colors.gray85};
    outline: none;
  }
`;

// Shows the icon of the theme it switches to (moon in light mode, sun in dark mode)
export const StyledThemeToggle = styled.button`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-left: 16px;
  padding: 0;
  border: 1px solid ${Colors.gray70};
  border-radius: 50%;
  background-color: transparent;
  font-size: 14px;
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
