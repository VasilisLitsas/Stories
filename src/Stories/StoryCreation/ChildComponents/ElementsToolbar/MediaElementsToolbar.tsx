import {
  Button,
  EButtonAppearance,
  EButtonFillType,
} from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { useState } from "react";

import { IStoryImageFile } from "../../../../ReusableMaterial/Interfaces/IStory";
import UploadMediaModal from "../UploadMediaModal/UploadMediaModal";
import { StyledToolbarList } from "./ElementsToolbarStyles";

interface IProps {
  onAddImage(image: IStoryImageFile): void;
}

export default function MediaElementsToolbar(props: IProps) {
  const { onAddImage } = props;
  const [showUploadModal, setShowUploadModal] = useState(false);

  return (
    <StyledToolbarList>
      <Button
        text="Upload Image"
        icon={EIcons.UPLOAD}
        appearance={EButtonAppearance.primary}
        fillType={EButtonFillType.outlined}
        fullWidth
        onClick={() => setShowUploadModal(true)}
      />
      {/* <Button
        text="Select from collection"
        icon={EIcons.IMAGE}
        appearance={EButtonAppearance.light}
        fillType={EButtonFillType.outlined}
        fullWidth
        disabled
      /> */}

      {showUploadModal && (
        <UploadMediaModal
          imagesOnly
          onClose={() => setShowUploadModal(false)}
          onUpload={(image) => {
            setShowUploadModal(false);
            onAddImage(image);
          }}
        />
      )}
    </StyledToolbarList>
  );
}
