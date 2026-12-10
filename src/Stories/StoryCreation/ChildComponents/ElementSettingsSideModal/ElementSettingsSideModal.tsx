import {
  Button,
  EButtonAppearance,
  EButtonFillType,
} from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { SideModal } from "@xm-package-katana-ui/modals";

import { EStoryElementType } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import { getElementAspectRatio } from "../../../../ReusableMaterial/Functions/storyElements";
import {
  IDevice,
  IImageStyle,
  IPosition,
  ISize,
  IStoryImageFile,
  ITextStyle,
  TStoryElement,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import ElementDurationSettings from "./ElementDurationSettings";
import ImageSettings from "./ImageSettings";
import PositionSizeSettings from "./PositionSizeSettings";
import TextSettings from "./TextSettings";

interface IProps {
  element: TStoryElement;
  device: IDevice;
  storyDurationMs: number;
  appendTo: HTMLDivElement;
  onClose(): void;
  onDelete(): void;
  onUpdate(changes: Partial<TStoryElement>): void;
  onLayoutChange(position: IPosition, size: ISize): void;
}

const ELEMENT_TITLES: Record<EStoryElementType, string> = {
  [EStoryElementType.TEXT]: "Text",
  [EStoryElementType.IMAGE]: "Image",
};

export default function ElementSettingsSideModal(props: IProps) {
  const {
    appendTo,
    device,
    element,
    onClose,
    onDelete,
    onLayoutChange,
    onUpdate,
    storyDurationMs,
  } = props;

  const handleStyleChange = (changes: Partial<ITextStyle | IImageStyle>) =>
    onUpdate({
      style: { ...element.style, ...changes },
    } as Partial<TStoryElement>);

  // Keeps the current width; the height follows the new image's aspect ratio
  const handleImageChange = ({ aspectRatio, name, url }: IStoryImageFile) => {
    onUpdate({ name, url, aspectRatio });
    onLayoutChange(element.position, {
      width: element.size.width,
      height: Math.round(element.size.width / aspectRatio),
    });
  };

  return (
    <SideModal
      title={ELEMENT_TITLES[element.type]}
      onClose={onClose}
      appendTo={appendTo}
      showBackdrop={false}
      outsideClickDisabled
      footer={
        <Button
          text="Delete element"
          icon={EIcons.TRASH_ALT}
          appearance={EButtonAppearance.danger}
          fillType={EButtonFillType.outlined}
          fullWidth
          onClick={onDelete}
        />
      }
    >
      {element.type === EStoryElementType.TEXT && (
        <TextSettings
          element={element}
          onChange={onUpdate}
          onStyleChange={handleStyleChange}
        />
      )}
      <PositionSizeSettings
        title={element.type === EStoryElementType.IMAGE ? "Style" : undefined}
        position={element.position}
        size={element.size}
        rotation={element.rotation}
        aspectRatio={getElementAspectRatio(element)}
        device={device}
        onChange={onLayoutChange}
        onRotationChange={(rotation) => onUpdate({ rotation })}
      >
        {element.type === EStoryElementType.IMAGE && (
          <ImageSettings
            element={element}
            onImageChange={handleImageChange}
            onStyleChange={handleStyleChange}
          />
        )}
      </PositionSizeSettings>
      <ElementDurationSettings
        timing={element.timing}
        storyDurationMs={storyDurationMs}
        onChange={(timing) => onUpdate({ timing })}
      />
    </SideModal>
  );
}
