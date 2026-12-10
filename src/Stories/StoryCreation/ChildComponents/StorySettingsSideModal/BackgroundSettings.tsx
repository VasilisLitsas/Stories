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
  useState,
} from "react";

import AutoApplyColorPicker from "../../../../ReusableComponents/CustomComponents/AutoApplyColorPicker/AutoApplyColorPicker";
import {
  ACCEPTED_STORY_IMAGE_TYPES,
  ACCEPTED_STORY_VIDEO_TYPES,
  BACKGROUND_POSITION_OPTIONS,
  BACKGROUND_SIZING_LABELS,
  DEFAULT_BACKGROUND_MEDIA_LAYOUT,
} from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  EBackgroundPosition,
  EBackgroundSizing,
  EStoryMediaType,
} from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import { colorToHex } from "../../../../ReusableMaterial/Functions/storyElements";
import { createStoryBackgroundMedia } from "../../../../ReusableMaterial/Functions/storyMedia";
import {
  IStoryBackground,
  IStoryBackgroundMedia,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledSettingsSection,
  StyledSettingsSectionTitle,
} from "../ElementSettingsSideModal/ElementSettingsStyles";
import { StyledUploadError } from "../UploadMediaModal/UploadMediaModalStyles";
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
  const [isProcessing, setIsProcessing] = useState(false);
  // Tied to the background it was raised for, so it disappears once the
  // background changes or another story becomes active
  const [uploadError, setUploadError] = useState<{
    background: IStoryBackground;
    message: string;
  } | null>(null);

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

  const { media } = background;
  // Background media can only be replaced with media of the same type
  const mediaType = media?.type ?? EStoryMediaType.IMAGE;
  const isVideo = mediaType === EStoryMediaType.VIDEO;
  const error =
    uploadError?.background === background ? uploadError.message : null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so selecting the same file again still triggers onChange
    e.target.value = "";
    if (!file || isProcessing) return;

    setUploadError(null);
    setIsProcessing(true);
    try {
      const newMedia = await createStoryBackgroundMedia(file);
      if (newMedia.type !== mediaType) {
        if (newMedia.type === EStoryMediaType.VIDEO) {
          URL.revokeObjectURL(newMedia.url);
        }
        throw new Error(
          isVideo
            ? "A video background can only be replaced with a video (.mp4 or .mov)."
            : "An image background can only be replaced with an image (PNG, JPEG, WEBP or GIF)."
        );
      }
      onChange({ media: newMedia });
    } catch (err) {
      setUploadError({
        background,
        message:
          err instanceof Error ? err.message : "The file couldn't be read.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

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
            title={
              isVideo ? "Replace background video" : "Upload background image"
            }
            disabled={isProcessing}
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
            <span>
              {isProcessing ? "Checking media..." : media?.name ?? "Image"}
            </span>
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
            accept={
              isVideo ? ACCEPTED_STORY_VIDEO_TYPES : ACCEPTED_STORY_IMAGE_TYPES
            }
            data-testid="background-media-input"
            onChange={handleFileChange}
          />
        </StyledValueBox>
      </StyledSettingsRow>
      {error && <StyledUploadError role="alert">{error}</StyledUploadError>}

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
