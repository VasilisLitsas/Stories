import {
  Button,
  EButtonAppearance,
  EButtonFillType,
} from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";

import { StyledToolbarHint, StyledToolbarList } from "./ElementsToolbarStyles";

export default function MediaElementsToolbar() {
  return (
    <StyledToolbarList>
      <Button
        text="Upload Media"
        icon={EIcons.UPLOAD}
        appearance={EButtonAppearance.light}
        fillType={EButtonFillType.outlined}
        fullWidth
        disabled
      />
      <Button
        text="Select from collection"
        icon={EIcons.IMAGE}
        appearance={EButtonAppearance.light}
        fillType={EButtonFillType.outlined}
        fullWidth
        disabled
      />
      <StyledToolbarHint>Media elements are coming soon.</StyledToolbarHint>
    </StyledToolbarList>
  );
}
