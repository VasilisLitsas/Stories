import { memo, Ref } from "react";

import { EStoryElementType } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import { EStoryMediaType } from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import {
  getElementOpacity,
  getStoryDurationMs,
} from "../../../../ReusableMaterial/Functions/storyTiming";
import {
  PlaybackClock,
  usePlaybackTime,
} from "../../../../ReusableMaterial/Hooks/useStoryPlayback";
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
  // Only the playing story passes these: its video is controlled through
  // `videoRef` and its elements animate with `clock`. Others are shown static.
  videoRef?: Ref<HTMLVideoElement>;
  clock?: PlaybackClock;
}

// Read-only rendering of a story, at device size scaled by `scale`.
// Memoized so the preview's per-frame progress updates don't re-render it;
// the playing story re-renders through its clock subscription instead.
function StoryRenderer(props: IProps) {
  const { clock, device, scale, story, videoRef } = props;
  const timeMs = usePlaybackTime(clock);
  const durationMs = getStoryDurationMs(story);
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
          muted
          playsInline
          preload={videoRef ? "auto" : "metadata"}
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
            opacity: clock
              ? getElementOpacity(element.timing, timeMs, durationMs)
              : 1,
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
