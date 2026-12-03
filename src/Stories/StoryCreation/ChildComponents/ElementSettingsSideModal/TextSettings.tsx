import {
  Button,
  EButtonFillType,
  EButtonSizes,
} from "@xm-package-katana-ui/buttons";
import { DropdownList } from "@xm-package-katana-ui/dropdowns";
import { NumericInput, TextArea } from "@xm-package-katana-ui/inputs";

import AutoApplyColorPicker from "../../../../ReusableComponents/CustomComponents/AutoApplyColorPicker/AutoApplyColorPicker";
import { FONT_WEIGHT_OPTIONS } from "../../../../ReusableMaterial/Constants/storyConstants";
import { ETextAlign } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import {
  IStoryTextElement,
  ITextStyle,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledButtonGroup,
  StyledFieldLabel,
  StyledSettingsGrid,
  StyledSettingsSection,
  StyledSettingsSectionTitle,
} from "./ElementSettingsStyles";

interface IProps {
  element: IStoryTextElement;
  onChange(changes: Partial<Pick<IStoryTextElement, "text">>): void;
  onStyleChange(changes: Partial<ITextStyle>): void;
}

const TEXT_ALIGN_LABELS: Record<ETextAlign, string> = {
  [ETextAlign.LEFT]: "Left",
  [ETextAlign.CENTER]: "Center",
  [ETextAlign.RIGHT]: "Right",
};

export default function TextSettings(props: IProps) {
  const { element, onChange, onStyleChange } = props;
  const { style } = element;

  const selectedFontWeight =
    FONT_WEIGHT_OPTIONS.find((option) => option.value === style.fontWeight) ??
    FONT_WEIGHT_OPTIONS[1];

  return (
    <>
      <StyledSettingsSection>
        <StyledSettingsSectionTitle>Content</StyledSettingsSectionTitle>
        <TextArea
          label="Text"
          rows={3}
          value={element.text}
          onChange={(e) => onChange({ text: e.value ?? "" })}
        />
      </StyledSettingsSection>

      <StyledSettingsSection>
        <StyledSettingsSectionTitle>Text</StyledSettingsSectionTitle>
        <StyledSettingsGrid>
          <NumericInput
            label="Font size"
            min={8}
            max={160}
            format="n0"
            value={style.fontSize}
            onChange={(e) => {
              if (e.value != null) onStyleChange({ fontSize: e.value });
            }}
          />
          <DropdownList
            label="Font weight"
            data={FONT_WEIGHT_OPTIONS}
            textField="text"
            dataItemKey="value"
            value={selectedFontWeight}
            onChange={(e) => onStyleChange({ fontWeight: e.value.value })}
          />
        </StyledSettingsGrid>

        <AutoApplyColorPicker
          label="Color"
          value={style.color}
          onChange={(color) => onStyleChange({ color })}
        />

        <div>
          <StyledFieldLabel>Alignment</StyledFieldLabel>
          <StyledButtonGroup>
            {Object.values(ETextAlign).map((align) => (
              <Button
                key={align}
                text={TEXT_ALIGN_LABELS[align]}
                size={EButtonSizes.SMALL}
                fillType={
                  style.textAlign === align
                    ? EButtonFillType.filled
                    : EButtonFillType.outlined
                }
                onClick={() => onStyleChange({ textAlign: align })}
              />
            ))}
          </StyledButtonGroup>
        </div>
      </StyledSettingsSection>
    </>
  );
}
