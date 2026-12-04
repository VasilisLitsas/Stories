import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const STORY_GAP = 16;
export const EDGE_SPACE = 16;
export const STORY_ACTIONS_HEIGHT = 32;
export const STORY_ACTIONS_GAP = 8;
export const VERTICAL_PADDING = 16;
// Room kept for the horizontal scrollbar so it never overlaps the stories
export const SCROLLBAR_ALLOWANCE = 12;

export const StyledStoryGroupScroller = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${STORY_GAP}px;
  padding: ${VERTICAL_PADDING}px 0;
  overflow-x: auto;
  overflow-y: hidden;
`;

// Grows to fill the free space, so the stories stay anchored to the right
// (last story centered) and only overflow to the left
export const StyledLeadingSpacer = styled.div`
  flex-grow: 1;
  flex-shrink: 0;
  align-self: stretch;
`;

export const StyledTrailingSpacer = styled.div`
  flex-grow: 0;
  flex-shrink: 0;
  align-self: stretch;
`;

export const StyledStorySlot = styled.div`
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${STORY_ACTIONS_GAP}px;
`;

export const StyledStoryActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: ${STORY_ACTIONS_HEIGHT}px;

  & > div {
    display: flex;
    gap: 8px;
  }
`;

export const StyledAddStoryCanvas = styled.button`
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 2px dashed var(${EThemeVariables.BorderColor});
  border-radius: 12px;
  background-color: var(${EThemeVariables.ContentBg});
  color: var(${EThemeVariables.TextColor});
  cursor: pointer;
  opacity: 0.8;
  transition:
    opacity 150ms ease-out,
    border-color 150ms ease-out;

  &:hover,
  &:focus-visible {
    opacity: 1;
    border-color: var(${EThemeVariables.ActiveBorderColor});
    outline: none;
  }
`;
