import { IconButton } from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { ReactNode } from "react";

import {
  StyledLeftSideModal,
  StyledLeftSideModalBody,
  StyledLeftSideModalHeader,
} from "./LeftSideModalStyles";

interface IProps {
  title: string;
  onClose(): void;
  children: ReactNode;
  width?: number;
}

// Docked (non-portal) side modal that slides in from the left and pushes the
// rest of the workspace instead of overlaying it.
export default function LeftSideModal(props: IProps) {
  const { children, onClose, title, width = 280 } = props;

  return (
    <StyledLeftSideModal $width={width} aria-label={title}>
      <StyledLeftSideModalHeader>
        {title}
        <IconButton icon={EIcons.TIMES} title="Close" onClick={onClose} />
      </StyledLeftSideModalHeader>
      <StyledLeftSideModalBody>{children}</StyledLeftSideModalBody>
    </StyledLeftSideModal>
  );
}
