import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const StyledSettingsRow = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(${EThemeVariables.LabelColor});
`;

export const StyledValueBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  height: 36px;
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid var(${EThemeVariables.BorderColor});
  border-radius: 6px;
  color: var(${EThemeVariables.FormTextColor});
`;

export const StyledMediaButton = styled.button`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 10px;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;

  & span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const StyledThumbnail = styled.div<{ $imageUrl: string | null }>`
  flex: 0 0 24px;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid var(${EThemeVariables.BorderColor});
  background: ${({ $imageUrl }) =>
    $imageUrl
      ? `center / cover no-repeat url("${$imageUrl}")`
      : // Checkerboard to signal "no image"
        `repeating-conic-gradient(#000 0% 25%, #fff 0% 50%) 50% / 12px 12px`};
`;

export const StyledHiddenFileInput = styled.input`
  display: none;
`;

export const StyledColorValue = styled.span`
  font-family: monospace;
  font-size: 13px;
`;

export const StyledLabelWithInfo = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

// Shrinks the katana/kendo ColorPicker down to a compact color swatch
export const StyledColorSwatch = styled.div`
  flex: 0 0 auto;

  & > div,
  & > div > div,
  & .xm-color-picker,
  & .k-colorpicker {
    width: auto !important;
  }

  & .k-colorpicker {
    border: none;
    background: transparent;
    box-shadow: none;
  }

  & .k-input-inner {
    padding: 0;
  }

  & .k-color-preview {
    width: 24px;
    height: 24px;
    border-radius: 4px;
  }
`;
