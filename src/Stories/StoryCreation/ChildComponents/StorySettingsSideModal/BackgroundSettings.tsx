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
  HTMLAttributes,
  ReactElement,
  useEffect,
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
  EBackgroundPosition,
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
  // Temporary canvas preview while hovering a position option (null clears it)
  onPreviewPosition(position: EBackgroundPosition | null): void;
}

// Katana's DropdownList doesn't type `popupSettings`, but forwards it to Kendo.
// Same settings katana uses, plus an auto height so all 9 options are visible.
const POSITION_DROPDOWN_EXTRA_PROPS = {
  popupSettings: {
    animate: false,
    className: "dropdowns-animation__container",
    height: "auto",
  },
} as object;

export default function BackgroundSettings(props: IProps) {
  const { background, onChange, onPreviewPosition } = props;
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Never leave a stale preview behind
  useEffect(() => () => onPreviewPosition(null), [onPreviewPosition]);

  // Previews the hovered position on the canvas; adds a divider above
  // the first item of each row (Left, Bottom Left) of the 3x3 grid
  const renderPositionItem = (
    li: ReactElement<HTMLLIElement>,
    itemProps: ListItemProps
  ) => {
    // Kendo types `li` as HTMLLIElement props; it is a regular <li> element
    const item = li as unknown as ReactElement<HTMLAttributes<HTMLLIElement>>;
    const isRowStart = itemProps.index > 0 && itemProps.index % 3 === 0;

    return cloneElement(item, {
      style: {
        ...item.props.style,
        ...(isRowStart && {
          borderTop: `1px solid var(${EThemeVariables.BorderColor})`,
        }),
      },
      onMouseEnter: () => onPreviewPosition(itemProps.dataItem.value),
      onMouseLeave: () => onPreviewPosition(null),
    });
  };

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
              onClose={() => onPreviewPosition(null)}
              onChange={(e) => {
                onPreviewPosition(null);
                updateMedia({ position: e.value.value });
              }}
              {...POSITION_DROPDOWN_EXTRA_PROPS}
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
