import { TEXT_PRESETS } from "../../../../ReusableMaterial/Constants/storyConstants";
import { ETextVariant } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import {
  StyledAddTextButton,
  StyledToolbarHint,
  StyledToolbarList,
} from "./ElementsToolbarStyles";

interface IProps {
  onAddText(variant: ETextVariant): void;
}

// Button font sizes are a scaled-down preview of each preset
const BUTTON_FONT_SIZES: Record<ETextVariant, number> = {
  [ETextVariant.TITLE]: 22,
  [ETextVariant.SUBTITLE]: 17,
  [ETextVariant.BODY]: 14,
};

export default function TextElementsToolbar(props: IProps) {
  const { onAddText } = props;

  return (
    <StyledToolbarList>
      {Object.values(ETextVariant).map((variant) => (
        <StyledAddTextButton
          key={variant}
          type="button"
          $fontSize={BUTTON_FONT_SIZES[variant]}
          $fontWeight={TEXT_PRESETS[variant].style.fontWeight}
          onClick={() => onAddText(variant)}
        >
          {TEXT_PRESETS[variant].label}
        </StyledAddTextButton>
      ))}
      <StyledToolbarHint>
        Click an option to add it to the center of the story.
      </StyledToolbarHint>
    </StyledToolbarList>
  );
}
