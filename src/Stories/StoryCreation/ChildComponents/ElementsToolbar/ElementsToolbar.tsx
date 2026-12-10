import { EStoryToolbarSections } from "../../../../ReusableMaterial/Enums/EStoryToolbarSections";
import { ETextVariant } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import { IStoryImageFile } from "../../../../ReusableMaterial/Interfaces/IStory";
import MediaElementsToolbar from "./MediaElementsToolbar";
import TextElementsToolbar from "./TextElementsToolbar";

interface IProps {
  section: EStoryToolbarSections;
  onAddText(variant: ETextVariant): void;
  onAddImage(image: IStoryImageFile): void;
}

export const TOOLBAR_SECTION_TITLES: Record<EStoryToolbarSections, string> = {
  [EStoryToolbarSections.TEXT]: "Text",
  [EStoryToolbarSections.MEDIA]: "Media",
};

export default function ElementsToolbar(props: IProps) {
  const { onAddImage, onAddText, section } = props;

  switch (section) {
    case EStoryToolbarSections.TEXT:
      return <TextElementsToolbar onAddText={onAddText} />;
    case EStoryToolbarSections.MEDIA:
      return <MediaElementsToolbar onAddImage={onAddImage} />;
    default:
      return null;
  }
}
