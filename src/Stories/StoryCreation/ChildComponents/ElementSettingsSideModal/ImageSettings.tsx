import { NumericInput, Slider } from "@xm-package-katana-ui/inputs";
import { useState } from "react";

import {
  IImageStyle,
  IStoryImageElement,
  IStoryImageFile,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import UploadMediaModal from "../UploadMediaModal/UploadMediaModal";
import {
  StyledFieldLabel,
  StyledImageName,
  StyledImagePicker,
  StyledImageThumbnail,
  StyledRadiusRow,
} from "./ElementSettingsStyles";

interface IProps {
  element: IStoryImageElement;
  onImageChange(image: IStoryImageFile): void;
  onStyleChange(changes: Partial<IImageStyle>): void;
}

export default function ImageSettings(props: IProps) {
  const { element, onImageChange, onStyleChange } = props;
  const [showUploadModal, setShowUploadModal] = useState(false);
  // Beyond half of the shorter side the corners can't get any rounder
  const maxRadius = Math.floor(
    Math.min(element.size.width, element.size.height) / 2
  );
  const radius = Math.min(element.style.radius, maxRadius);

  return (
    <>
      <div>
        <StyledFieldLabel>Image</StyledFieldLabel>
        <StyledImagePicker
          type="button"
          title="Change image"
          onClick={() => setShowUploadModal(true)}
        >
          <StyledImageThumbnail src={element.url} alt="" />
          <StyledImageName>{element.name}</StyledImageName>
        </StyledImagePicker>
      </div>

      <div>
        <StyledFieldLabel>Radius</StyledFieldLabel>
        <StyledRadiusRow>
          <NumericInput
            min={0}
            max={maxRadius}
            format="n0"
            value={radius}
            onChange={(e) => {
              if (e.value != null)
                onStyleChange({ radius: Math.round(e.value) });
            }}
          />
          <Slider
            min={0}
            max={maxRadius}
            step={1}
            buttons={false}
            value={radius}
            onChange={(e) => onStyleChange({ radius: Math.round(e.value) })}
          />
        </StyledRadiusRow>
      </div>

      {showUploadModal && (
        <UploadMediaModal
          imagesOnly
          onClose={() => setShowUploadModal(false)}
          onUpload={(image) => {
            setShowUploadModal(false);
            onImageChange(image);
          }}
        />
      )}
    </>
  );
}
