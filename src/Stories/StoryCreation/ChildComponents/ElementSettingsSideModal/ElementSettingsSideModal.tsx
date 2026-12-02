import {
  Button,
  EButtonAppearance,
  EButtonFillType,
} from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { SideModal } from "@xm-package-katana-ui/modals";

import { EStoryElementType } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import {
  IDevice,
  IPosition,
  ISize,
  IStoryTextElement,
  ITextStyle,
  TStoryElement,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import PositionSizeSettings from "./PositionSizeSettings";
import TextSettings from "./TextSettings";

interface IProps {
  element: TStoryElement;
  device: IDevice;
  appendTo: HTMLDivElement;
  onClose(): void;
  onDelete(): void;
  onUpdate(changes: Partial<TStoryElement>): void;
  onLayoutChange(position: IPosition, size: ISize): void;
}

const ELEMENT_TITLES: Record<EStoryElementType, string> = {
  [EStoryElementType.TEXT]: "Text",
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
  } = props;

  const handleTextStyleChange = (changes: Partial<ITextStyle>) =>
    onUpdate({
      style: { ...(element as IStoryTextElement).style, ...changes },
    });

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
          onStyleChange={handleTextStyleChange}
        />
      )}
      <PositionSizeSettings
        position={element.position}
        size={element.size}
        device={device}
        onChange={onLayoutChange}
      />
    </SideModal>
  );
}
