import { Colors } from "@xm-package-katana-ui/katana-theme";
import styled from "styled-components";

export const StyledOrderDropdown = styled.div`
  position: relative;
`;

export const StyledOrderTrigger = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 6px;
  background-color: ${Colors.gray90};
  color: ${Colors.white};
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  & > svg {
    font-size: 11px;
  }

  &:hover,
  &[aria-expanded="true"] {
    background-color: ${Colors.gray85};
  }

  &:focus-visible {
    outline: 2px dotted ${Colors.gray60};
    outline-offset: 2px;
  }
`;

export const StyledOrderMenu = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 140px;
  max-height: 280px;
  overflow-y: auto;
  padding: 6px;
  box-sizing: border-box;
  border: 1px solid ${Colors.gray70};
  border-radius: 8px;
  background-color: ${Colors.gray90};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
`;

export const StyledOrderDivider = styled.div`
  flex: none;
  height: 1px;
  margin: 4px 0;
  background-color: ${Colors.gray70};
`;

export const StyledOrderOption = styled.button<{ $current?: boolean }>`
  flex: none;
  width: 100%;
  padding: 7px 12px;
  border: none;
  border-radius: 6px;
  background-color: ${({ $current }) =>
    $current ? Colors.gray85 : "transparent"};
  color: ${Colors.white};
  font-size: 13px;
  font-weight: ${({ $current }) => ($current ? 700 : 400)};
  text-align: center;
  white-space: nowrap;
  cursor: pointer;

  &:hover:not(:disabled),
  &:focus-visible {
    background-color: ${Colors.gray85};
    font-weight: 700;
    outline: none;
  }

  &:disabled {
    color: ${Colors.gray50};
    cursor: default;
  }
`;
