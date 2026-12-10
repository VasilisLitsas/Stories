import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const StyledToolbarList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const StyledAddTextButton = styled.button<{
  $fontSize: number;
  $fontWeight: number;
}>`
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(${EThemeVariables.BorderColor});
  border-radius: 6px;
  background-color: transparent;
  color: var(${EThemeVariables.HeadingsColor});
  font-size: ${({ $fontSize }) => $fontSize}px;
  font-weight: ${({ $fontWeight }) => $fontWeight};
  text-align: canter;
  cursor: pointer;
  transition: background-color 150ms ease-out, border-color 150ms ease-out;

  &:hover,
  &:focus-visible {
    background-color: var(${EThemeVariables.HoverStateBg});
    border-color: var(${EThemeVariables.FocusedBorderColor});
    outline: none;
  }
`;

export const StyledToolbarHint = styled.div`
  font-size: 12px;
  color: var(${EThemeVariables.SubtitleColor});
`;
