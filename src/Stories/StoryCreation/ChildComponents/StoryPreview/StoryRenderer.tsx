import { memo, Ref } from "react";

import { EStoryElementType } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import { EStoryMediaType } from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import {
  IDevice,
  IStory,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledBackgroundImage,
  StyledBackgroundVideo,
  StyledDeviceCanvas,
} from "../DeviceCanvas/DeviceCanvasStyles";
import ImageElement from "../ImageElement/ImageElement";
import TextElement from "../TextElement/TextElement";

interface IProps {
  story: IStory;
  device: IDevice;
  scale: number;
  // Only the playing story passes these; other videos stay paused on their first frame
  videoRef?: Ref<HTMLVideoElement>;
  muted?: boolean;
  onVideoEnded?(): void;
}

// Read-only rendering of a story, at device size scaled by `scale`.
// Memoized so the preview's per-frame progress updates don't re-render it.
function StoryRenderer(props: IProps) {
  const { device, muted = true, onVideoEnded, scale, story, videoRef } = props;
  const { color, media } = story.settings.background;
  const mediaLayoutStyle = media
    ? { objectFit: media.sizing, objectPosition: media.position }
    : undefined;

  return (
    <StyledDeviceCanvas
      style={{
        width: device.width,
        height: device.height,
        transform: `scale(${scale})`,
        backgroundColor: color,
      }}
    >
      {media?.type === EStoryMediaType.IMAGE && (
        <StyledBackgroundImage
          src={media.url}
          alt=""
          draggable={false}
          style={mediaLayoutStyle}
        />
      )}
      {media?.type === EStoryMediaType.VIDEO && (
        <StyledBackgroundVideo
          ref={videoRef}
          src={media.url}
          style={mediaLayoutStyle}
          data-testid="preview-video"
          muted={muted}
          playsInline
          preload={videoRef ? "auto" : "metadata"}
          onEnded={onVideoEnded}
        />
      )}
      {story.elements.map((element) => (
        <div
          key={element.id}
          style={{
            position: "absolute",
            left: element.position.x,
            top: element.position.y,
            width: element.size.width,
            height: element.size.height,
            transform: element.rotation
              ? `rotate(${element.rotation}deg)`
              : undefined,
          }}
        >
          {element.type === EStoryElementType.TEXT && (
            <TextElement element={element} />
          )}
          {element.type === EStoryElementType.IMAGE && (
            <ImageElement element={element} />
          )}
        </div>
      ))}
    </StyledDeviceCanvas>
  );
}

export default memo(StoryRenderer);
