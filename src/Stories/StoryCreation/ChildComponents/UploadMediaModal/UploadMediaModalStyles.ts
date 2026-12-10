import { Colors, EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled, { css } from "styled-components";

export const StyledDropZone = styled.div<{ $dragging: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 480px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 16px 24px 24px;
  border: 2px dashed transparent;
  border-radius: 12px;
  text-align: center;
  transition: border-color 150ms ease-out, background-color 150ms ease-out;

  ${({ $dragging }) =>
    $dragging &&
    css`
      border-color: var(${EThemeVariables.ActiveBorderColor});
      background-color: var(${EThemeVariables.HoverStateBg});
    `}
`;

export const StyledIllustration = styled.div`
  position: relative;
  width: 180px;
  height: 140px;
  /* Lets drag events reach the drop zone without flickering */
  pointer-events: none;
`;

const StyledPhoneCard = styled.div`
  position: absolute;
  top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 120px;
  border: 4px solid rgba(255, 255, 255, 0.35);
  border-radius: 12px;
  color: ${Colors.white};
  font-size: 28px;
`;

export const StyledImageCard = styled(StyledPhoneCard)<{ $centered?: boolean }>`
  left: ${({ $centered }) => ($centered ? "54px" : "24px")};
  z-index: 1;
  transform: rotate(${({ $centered }) => ($centered ? 0 : -14)}deg);
  background: linear-gradient(180deg, #d9c8f5 0%, #6d38d6 100%);
`;

export const StyledVideoCard = styled(StyledPhoneCard)`
  right: 24px;
  transform: rotate(14deg);
  background: linear-gradient(180deg, #f6c3b8 0%, #e9604a 100%);
  opacity: 0.9;
`;

export const StyledDropZoneTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(${EThemeVariables.HeadingsColor});
`;

export const StyledMediaRules = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(${EThemeVariables.SubtitleColor});
`;

export const StyledBrowseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 48px;
  margin-top: 8px;
  border: 1px solid var(${EThemeVariables.BorderColor});
  border-radius: 8px;
  background-color: ${Colors.white};
  color: #1b1b3a;
  font: inherit;
  font-size: 16px;
  cursor: pointer;

  &:hover:not(:disabled),
  &:focus-visible {
    border-color: var(${EThemeVariables.ActiveBorderColor});
    outline: none;
  }

  &:disabled {
    cursor: progress;
    opacity: 0.7;
  }
`;

export const StyledUploadError = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${Colors.red75};
`;

export const StyledHiddenMediaInput = styled.input`
  display: none;
`;
