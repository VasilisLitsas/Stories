import { faVideo } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ListItemProps } from "@progress/kendo-react-dropdowns";
import {
  Button,
  EButtonFillType,
  EButtonSizes,
  IconButton,
} from "@xm-package-katana-ui/buttons";
import { DropdownList } from "@xm-package-katana-ui/dropdowns";
import { EIcons } from "@xm-package-katana-ui/icons";
import { EThemeVariables } from "@xm-package-katana-ui/katana-theme";
import {
  ChangeEvent,
  cloneElement,
  CSSProperties,
  ReactElement,
  useRef,
} from "react";

import AutoApplyColorPicker from "../../../../ReusableComponents/CustomComponents/AutoApplyColorPicker/AutoApplyColorPicker";
import {
  ACCEPTED_BACKGROUND_IMAGE_TYPES,
  BACKGROUND_POSITION_OPTIONS,
  BACKGROUND_SIZING_LABELS,
  DEFAULT_BACKGROUND_MEDIA_LAYOUT,
} from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  EBackgroundSizing,
  EStoryMediaType,
} from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import {
  colorToHex,
  readFileAsDataUrl,
} from "../../../../ReusableMaterial/Functions/storyElements";
import {
  IStoryBackground,
  IStoryBackgroundMedia,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledSettingsSection,
  StyledSettingsSectionTitle,
} from "../ElementSettingsSideModal/ElementSettingsStyles";
import {
  StyledColorSwatch,
  StyledColorValue,
  StyledHiddenFileInput,
  StyledMediaButton,
  StyledSegmentedControl,
  StyledSettingsRow,
  StyledThumbnail,
  StyledValueBox,
} from "./StorySettingsStyles";

interface IProps {
  background: IStoryBackground;
  onChange(changes: Partial<IStoryBackground>): void;
}

// Divider above the first item of each row (Left, Bottom Left) of the 3x3 grid
const renderPositionItem = (
  li: ReactElement<HTMLLIElement>,
  itemProps: ListItemProps
) => {
  if (itemProps.index === 0 || itemProps.index % 3 !== 0) return li;

  // Kendo types `li` as HTMLLIElement props; it is a regular <li> element
  const item = li as unknown as ReactElement<{ style?: CSSProperties }>;
  return cloneElement(item, {
    style: {
      ...item.props.style,
      borderTop: `1px solid var(${EThemeVariables.BorderColor})`,
    },
  });
};

export default function BackgroundSettings(props: IProps) {
  const { background, onChange } = props;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so selecting the same file again still triggers onChange
    e.target.value = "";
    if (!file) return;

    const url = await readFileAsDataUrl(file);
    onChange({
      media: {
        ...DEFAULT_BACKGROUND_MEDIA_LAYOUT,
        type: EStoryMediaType.IMAGE,
        name: file.name,
        url,
      },
    });
  };

  const { media } = background;
  const selectedPosition = BACKGROUND_POSITION_OPTIONS.find(
    (option) =>
      option.value ===
      (media?.position ?? DEFAULT_BACKGROUND_MEDIA_LAYOUT.position)
  );

  const updateMedia = (
    changes: Partial<Pick<IStoryBackgroundMedia, "sizing" | "position">>
  ) => {
    if (media) onChange({ media: { ...media, ...changes } });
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
            <StyledThumbnail
              $imageUrl={
                media?.type === EStoryMediaType.IMAGE ? media.url : null
              }
              $isVideo={media?.type === EStoryMediaType.VIDEO}
            >
              {media?.type === EStoryMediaType.VIDEO && (
                <FontAwesomeIcon icon={faVideo} />
              )}
            </StyledThumbnail>
            <span>{media?.name ?? "Image"}</span>
          </StyledMediaButton>
          {media && (
            <IconButton
              icon={EIcons.TIMES}
              title="Remove background media"
              onClick={() => onChange({ media: null })}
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

      {media && (
        <>
          <StyledSettingsRow>
            Sizing
            <StyledSegmentedControl role="group" aria-label="Sizing">
              {Object.values(EBackgroundSizing).map((sizing) => (
                <Button
                  key={sizing}
                  text={BACKGROUND_SIZING_LABELS[sizing]}
                  size={EButtonSizes.SMALL}
                  fillType={
                    media.sizing === sizing
                      ? EButtonFillType.filled
                      : EButtonFillType.outlined
                  }
                  onClick={() => updateMedia({ sizing })}
                />
              ))}
            </StyledSegmentedControl>
          </StyledSettingsRow>

          <StyledSettingsRow>
            Position
            <DropdownList
              data={BACKGROUND_POSITION_OPTIONS}
              textField="text"
              dataItemKey="value"
              value={selectedPosition}
              itemRender={renderPositionItem}
              filterable={false}
              onChange={(e) => updateMedia({ position: e.value.value })}
            />
          </StyledSettingsRow>
        </>
      )}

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
