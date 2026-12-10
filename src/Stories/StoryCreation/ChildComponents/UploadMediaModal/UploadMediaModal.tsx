import {
  faArrowUpFromBracket,
  faImage,
  faVideo,
} from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Modal } from "@xm-package-katana-ui/modals";
import { ChangeEvent, DragEvent, useEffect, useRef, useState } from "react";

import {
  ACCEPTED_STORY_IMAGE_TYPES,
  ACCEPTED_STORY_MEDIA_TYPES,
} from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  createStoryBackgroundMedia,
  createStoryImageFile,
} from "../../../../ReusableMaterial/Functions/storyMedia";
import {
  IStoryBackgroundMedia,
  IStoryImageFile,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledBrowseButton,
  StyledDropZone,
  StyledDropZoneTitle,
  StyledHiddenMediaInput,
  StyledIllustration,
  StyledImageCard,
  StyledMediaRules,
  StyledUploadError,
  StyledVideoCard,
} from "./UploadMediaModalStyles";

// `imagesOnly` is used for image elements: no videos and a lower GIF size limit
type TProps = { onClose(): void } & (
  | { imagesOnly?: false; onUpload(media: IStoryBackgroundMedia): void }
  | { imagesOnly: true; onUpload(image: IStoryImageFile): void }
);

export default function UploadMediaModal(props: TProps) {
  const { imagesOnly, onClose } = props;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isMountedRef = useRef(true);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleFile = async (file: File | undefined) => {
    if (!file || isProcessing) return;

    setError(null);
    setIsProcessing(true);
    try {
      if (props.imagesOnly) {
        const image = await createStoryImageFile(file);
        if (isMountedRef.current) props.onUpload(image);
      } else {
        const media = await createStoryBackgroundMedia(file);
        // The modal may have been closed while the file was being checked
        if (isMountedRef.current) props.onUpload(media);
        else URL.revokeObjectURL(media.url);
      }
    } catch (e) {
      if (!isMountedRef.current) return;
      setError(e instanceof Error ? e.message : "The file couldn't be read.");
    } finally {
      if (isMountedRef.current) setIsProcessing(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so selecting the same file again still triggers onChange
    e.target.value = "";
    handleFile(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    // Ignore leaving into a child of the drop zone
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <Modal
      title={imagesOnly ? "Upload image" : "Upload media"}
      onClose={onClose}
      dataTestId="upload-media-modal"
    >
      <StyledDropZone
        $dragging={isDragging}
        data-testid="upload-media-drop-zone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <StyledIllustration aria-hidden>
          <StyledImageCard $centered={imagesOnly}>
            <FontAwesomeIcon icon={faImage} />
          </StyledImageCard>
          {!imagesOnly && (
            <StyledVideoCard>
              <FontAwesomeIcon icon={faVideo} />
            </StyledVideoCard>
          )}
        </StyledIllustration>

        <StyledDropZoneTitle>
          Drag and drop your {imagesOnly ? "image" : "media"} here
        </StyledDropZoneTitle>
        <StyledMediaRules>
          {imagesOnly ? (
            "Image: 1080x2160, PNG, JPEG, WEBP, GIF (max 3MB for GIF)"
          ) : (
            <>
              Image: 1080x2160, PNG, JPEG, WEBP, GIF (max 8MB for GIF)
              <br />
              Video: Up to 20 min or 128 MB, .mp4 or .mov and 9:18
            </>
          )}
        </StyledMediaRules>

        {error && <StyledUploadError role="alert">{error}</StyledUploadError>}

        <StyledBrowseButton
          type="button"
          disabled={isProcessing}
          onClick={() => fileInputRef.current?.click()}
        >
          <FontAwesomeIcon icon={faArrowUpFromBracket} />
          {isProcessing
            ? `Checking ${imagesOnly ? "image" : "media"}...`
            : `Browse ${imagesOnly ? "Image" : "Media"}`}
        </StyledBrowseButton>
        <StyledHiddenMediaInput
          ref={fileInputRef}
          type="file"
          accept={
            imagesOnly ? ACCEPTED_STORY_IMAGE_TYPES : ACCEPTED_STORY_MEDIA_TYPES
          }
          data-testid="upload-media-input"
          onChange={handleInputChange}
        />
      </StyledDropZone>
    </Modal>
  );
}
