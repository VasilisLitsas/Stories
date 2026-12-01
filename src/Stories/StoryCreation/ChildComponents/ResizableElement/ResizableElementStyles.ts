import { Colors } from "@xm-package-katana-ui/katana-theme";
import styled, { css } from "styled-components";

import { EResizeHandle } from "./EResizeHandle";

const HANDLE_SIZE = 10;

export const StyledResizableElement = styled.div<{ $selected: boolean }>`
  position: absolute;
  box-sizing: border-box;
  cursor: move;
  touch-action: none;
  user-select: none;
  outline: none;

  /* Pseudo-element border so global focus styles can't hide the selection */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    border: ${({ $selected }) =>
      $selected ? `2px solid ${Colors.blue90}` : "1px dashed transparent"};
  }

  &:hover::before {
    border: ${({ $selected }) =>
      $selected ? `2px solid ${Colors.blue90}` : `1px dashed ${Colors.blue75}`};
  }
`;

const handlePositions: Record<EResizeHandle, ReturnType<typeof css>> = {
  [EResizeHandle.N]: css`
    top: 0;
    left: 50%;
    cursor: ns-resize;
  `,
  [EResizeHandle.S]: css`
    top: 100%;
    left: 50%;
    cursor: ns-resize;
  `,
  [EResizeHandle.E]: css`
    top: 50%;
    left: 100%;
    cursor: ew-resize;
  `,
  [EResizeHandle.W]: css`
    top: 50%;
    left: 0;
    cursor: ew-resize;
  `,
  [EResizeHandle.NE]: css`
    top: 0;
    left: 100%;
    cursor: nesw-resize;
  `,
  [EResizeHandle.NW]: css`
    top: 0;
    left: 0;
    cursor: nwse-resize;
  `,
  [EResizeHandle.SE]: css`
    top: 100%;
    left: 100%;
    cursor: nwse-resize;
  `,
  [EResizeHandle.SW]: css`
    top: 100%;
    left: 0;
    cursor: nesw-resize;
  `,
};

export const StyledResizeHandle = styled.span<{
  $handle: EResizeHandle;
  $scale: number;
}>`
  position: absolute;
  width: ${HANDLE_SIZE}px;
  height: ${HANDLE_SIZE}px;
  box-sizing: border-box;
  border: 2px solid ${Colors.blue90};
  border-radius: 50%;
  background-color: ${Colors.white};
  /* Keep handles visually constant regardless of the canvas zoom */
  transform: translate(-50%, -50%) scale(${({ $scale }) => 1 / $scale});
  z-index: 1;
  ${({ $handle }) => handlePositions[$handle]}
`;
