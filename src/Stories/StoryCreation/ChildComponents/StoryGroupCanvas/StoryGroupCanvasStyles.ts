import { Colors, EThemeVariables } from "@xm-package-katana-ui/katana-theme";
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

// Sized (with the trailing spacer) so any story can be scrolled to the center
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

export const StyledAddStoryCanvas = styled.div`
  position: relative;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: 2px dashed var(${EThemeVariables.BorderColor});
  border-radius: 12px;
  background-color: var(${EThemeVariables.ContentBg});
  color: var(${EThemeVariables.TextColor});
  opacity: 0.8;
  overflow: hidden;
  transition:
    opacity 150ms ease-out,
    border-color 150ms ease-out;

  &:hover,
  &:focus-within {
    opacity: 1;
    border-color: var(${EThemeVariables.ActiveBorderColor});
  }
`;

// Kept in the DOM (only faded out) so the options stay reachable with Tab
export const StyledAddStoryOptions = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  padding: 10px;
  background-color: #000;
  opacity: 0;
  transition: opacity 150ms ease-out;

  ${StyledAddStoryCanvas}:hover &,
  ${StyledAddStoryCanvas}:focus-within & {
    opacity: 1;
  }
`;

export const StyledAddStoryOption = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 10px;
  border: 1px solid #2c2b45;
  border-radius: 14px;
  background-color: #0b0b16;
  color: ${Colors.white};
  font: inherit;
  font-size: 14px;
  line-height: 1.2;
  text-align: left;
  cursor: pointer;
  transition: border-color 150ms ease-out;

  &:hover,
  &:focus-visible {
    border-color: var(${EThemeVariables.ActiveBorderColor});
    outline: none;
  }

  & > span:last-child {
    min-width: 0;
    overflow-wrap: anywhere;
  }
`;

export const StyledOptionIcons = styled.span`
  display: flex;
  flex: 0 0 auto;

  /* Overlapping circles, like the image + video icons of "Upload media" */
  & > span + span {
    margin-left: -8px;
  }
`;

export const StyledOptionIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #3d3b6b;
  font-size: 13px;
`;
