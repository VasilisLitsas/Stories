import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const StyledSettingsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 4px;

  & + & {
    border-top: 1px solid var(${EThemeVariables.BorderColor});
  }
`;

export const StyledSettingsSectionTitle = styled.h6`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(${EThemeVariables.HeadingsColor});
`;

export const StyledSettingsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

export const StyledFieldLabel = styled.div`
  margin-bottom: 4px;
  font-size: 12px;
  color: var(${EThemeVariables.LabelColor});
`;

export const StyledButtonGroup = styled.div`
  display: flex;
  gap: 8px;
`;

// Sized like the background "Media" file input in the story settings
export const StyledImagePicker = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  height: 36px;
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid var(${EThemeVariables.BorderColor});
  border-radius: 6px;
  background: transparent;
  color: var(${EThemeVariables.FormTextColor});
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background-color: var(${EThemeVariables.HoverStateBg});
  }

  &:focus-visible {
    outline: none;
    border-color: var(${EThemeVariables.FocusedBorderColor});
  }
`;

export const StyledImageThumbnail = styled.img`
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  object-fit: cover;
`;

export const StyledImageName = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const StyledRadiusRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 12px;
`;
