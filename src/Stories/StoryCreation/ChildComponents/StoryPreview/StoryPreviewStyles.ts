import styled, { css } from "styled-components";

// Vertical space kept free around the playing story for the progress bars / header
export const PREVIEW_TOP_SPACE = 86;
export const PREVIEW_BOTTOM_SPACE = 26;

const iconButton = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 150ms ease-out;

  &:hover:not(:disabled) {
    background-color: rgba(255, 255, 255, 0.24);
  }

  &:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`;

export const StyledPreviewOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background-color: #000000;
  color: #ffffff;
  overflow: hidden;
  user-select: none;
`;

export const StyledProgressBars = styled.div`
  position: absolute;
  top: 14px;
  left: 26px;
  right: 26px;
  display: flex;
  gap: 6px;
`;

export const StyledProgressBar = styled.div`
  flex: 1;
  height: 3px;
  border-radius: 2px;
  background-color: rgba(255, 255, 255, 0.35);
  overflow: hidden;
`;

export const StyledProgressFill = styled.div`
  width: 100%;
  height: 100%;
  background-color: #ffffff;
  transform-origin: left center;
`;

export const StyledPreviewHeader = styled.div`
  position: absolute;
  top: 34px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 12px;
  transform: translateX(-50%);
`;

export const StyledStoryIdentity = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
  min-width: 0;
  font-size: 15px;

  & > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const StyledAvatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 36px;
  height: 36px;
  box-sizing: border-box;
  padding: 7px;
  border: 2px solid #ffffff;
  border-radius: 50%;
  background-color: #ffffff;

  & img {
    width: 100%;
  }
`;

export const StyledIconButton = styled.button`
  ${iconButton}
`;

export const StyledCornerActions = styled.div`
  position: absolute;
  top: 38px;
  right: 26px;
  display: flex;
  gap: 8px;
`;

export const StyledShortcuts = styled.div`
  position: absolute;
  top: 40px;
  right: 0;
  z-index: 1;
  min-width: 220px;
  padding: 12px 16px;
  border-radius: 8px;
  background-color: #1f1f1f;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
  font-size: 13px;

  & dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 8px 16px;
    margin: 0;
  }

  & dt {
    font-weight: 600;
    white-space: nowrap;
  }

  & dd {
    margin: 0;
    color: rgba(255, 255, 255, 0.75);
  }
`;

export const StyledStage = styled.div`
  position: absolute;
  top: ${PREVIEW_TOP_SPACE}px;
  bottom: ${PREVIEW_BOTTOM_SPACE}px;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`;

// Fixed width slot so the playing story stays centered even without a neighbour
export const StyledSideSlot = styled.div`
  display: flex;
  flex: none;
  justify-content: center;
  margin: 0 32px;
`;

const storyFrame = css`
  position: relative;
  flex: none;
  overflow: hidden;
  border-radius: 8px;
`;

export const StyledActiveStory = styled.div`
  ${storyFrame}
`;

export const StyledSideStory = styled.button`
  ${storyFrame}
  padding: 0;
  border: none;
  background: none;
  opacity: 0.45;
  cursor: pointer;
  transition: opacity 150ms ease-out;

  &:hover,
  &:focus-visible {
    opacity: 0.7;
    outline: none;
  }

  /* Static previews: nothing inside should react to the pointer */
  & > * {
    pointer-events: none;
  }
`;

export const StyledNavButton = styled.button`
  ${iconButton}
  background-color: transparent;
  font-size: 14px;

  &:disabled {
    visibility: hidden;
  }
`;
