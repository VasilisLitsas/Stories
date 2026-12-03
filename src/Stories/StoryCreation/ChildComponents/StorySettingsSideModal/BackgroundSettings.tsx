import { IconButton } from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { ChangeEvent, useRef } from "react";

import AutoApplyColorPicker from "../../../../ReusableComponents/CustomComponents/AutoApplyColorPicker/AutoApplyColorPicker";
import { ACCEPTED_BACKGROUND_IMAGE_TYPES } from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  colorToHex,
  readFileAsDataUrl,
} from "../../../../ReusableMaterial/Functions/storyElements";
import { IStoryBackground } from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledSettingsSection,
  StyledSettingsSectionTitle,
} from "../ElementSettingsSideModal/ElementSettingsStyles";
import {
  StyledColorSwatch,
  StyledColorValue,
  StyledHiddenFileInput,
  StyledMediaButton,
  StyledSettingsRow,
  StyledThumbnail,
  StyledValueBox,
} from "./StorySettingsStyles";

interface IProps {
  background: IStoryBackground;
  onChange(changes: Partial<IStoryBackground>): void;
}

export default function BackgroundSettings(props: IProps) {
  const { background, onChange } = props;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so selecting the same file again still triggers onChange
    e.target.value = "";
    if (!file) return;

    const url = await readFileAsDataUrl(file);
    onChange({ image: { name: file.name, url } });
  };

  return (
    <StyledSettingsSection>
      <StyledSettingsSectionTitle>Background</StyledSettingsSectionTitle>

      <StyledSettingsRow>
        Media
        <StyledValueBox>
          <StyledMediaButton
            type="button"
            title="Upload background image"
            onClick={() => fileInputRef.current?.click()}
          >
            <StyledThumbnail $imageUrl={background.image?.url ?? null} />
            <span>{background.image?.name ?? "Image"}</span>
          </StyledMediaButton>
          {background.image && (
            <IconButton
              icon={EIcons.TIMES}
              title="Remove background image"
              onClick={() => onChange({ image: null })}
            />
          )}
          <StyledHiddenFileInput
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_BACKGROUND_IMAGE_TYPES}
            data-testid="background-image-input"
            onChange={handleFileChange}
          />
        </StyledValueBox>
      </StyledSettingsRow>

      <StyledSettingsRow>
        Color
        <StyledValueBox>
          <StyledColorSwatch>
            <AutoApplyColorPicker
              value={background.color}
              views={["gradient"]}
              gradientSettings={{ opacity: false }}
              onChange={(color) => onChange({ color: colorToHex(color) })}
            />
          </StyledColorSwatch>
          <StyledColorValue>{background.color}</StyledColorValue>
        </StyledValueBox>
      </StyledSettingsRow>
    </StyledSettingsSection>
  );
}
