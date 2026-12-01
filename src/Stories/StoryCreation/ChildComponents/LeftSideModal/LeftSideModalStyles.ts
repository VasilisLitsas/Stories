import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import styled, { keyframes } from "styled-components";

const slideFromLeft = keyframes`
  0% {
    transform: translateX(-40px);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
`;

export const StyledLeftSideModal = styled.aside<{ $width: number }>`
  display: flex;
  flex-direction: column;
  flex: 0 0 ${({ $width }) => $width}px;
  width: ${({ $width }) => $width}px;
  height: 100%;
  box-sizing: border-box;
  border-right: 1px solid var(${EThemeVariables.BorderColor});
  background-color: var(${EThemeVariables.ContentBg});
  animation: ${slideFromLeft} 150ms ease-out;
  z-index: 2;
`;

export const StyledLeftSideModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  font-size: 1.015625rem;
  font-weight: 500;
  color: var(${EThemeVariables.HeadingsColor});
  border-bottom: 1px solid var(${EThemeVariables.BorderColor});
`;

export const StyledLeftSideModalBody = styled.div`
  flex: 1 1 auto;
  padding: 16px;
  overflow-y: auto;
  overflow-x: hidden;
`;
