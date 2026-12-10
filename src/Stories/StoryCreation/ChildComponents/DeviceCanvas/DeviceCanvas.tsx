import { useState } from "react";

import { EStoryElementType } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import { EStoryMediaType } from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import {
  IDevice,
  IPosition,
  ISize,
  IStoryBackground,
  TStoryElement,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  getElementAspectRatio,
  getSafeZone,
  isOutsideSafeZone,
} from "../../../../ReusableMaterial/Functions/storyElements";
import ImageElement from "../ImageElement/ImageElement";
import ResizableElement, {
  ICenterSnap,
  NO_SNAP,
} from "../ResizableElement/ResizableElement";
import TextElement from "../TextElement/TextElement";
import {
  StyledBackgroundImage,
  StyledBackgroundVideo,
  StyledCenterGuide,
  StyledDeviceCanvas,
  StyledDeviceFrame,
  StyledUnsafeArea,
} from "./DeviceCanvasStyles";

interface IProps {
  device: IDevice;
  scale: number;
  background: IStoryBackground;
  elements: TStoryElement[];
  // Only the active story of the group can be edited
  active: boolean;
  selectedElementId: string | null;
  onActivate(): void;
  onSelectElement(id: string | null): void;
  onChangeElementLayout(id: string, position: IPosition, size: ISize): void;
}

export default function DeviceCanvas(props: IProps) {
  const {
    active,
    background,
    device,
    elements,
    onActivate,
    onChangeElementLayout,
    onSelectElement,
    scale,
    selectedElementId,
  } = props;
  const [interactingElementId, setInteractingElementId] = useState<
    string | null
  >(null);
  const [centerSnap, setCenterSnap] = useState<ICenterSnap>(NO_SNAP);

  const interactingElement = elements.find(
    (el) => el.id === interactingElementId
  );
  const showSafeZone =
    !!interactingElement &&
    isOutsideSafeZone(
      interactingElement.position,
      interactingElement.size,
      device
    );
  const safeZone = getSafeZone(device);
  const { media } = background;
  const mediaLayoutStyle = media
    ? { objectFit: media.sizing, objectPosition: media.position }
    : undefined;

  return (
    <StyledDeviceFrame
      $active={active}
      style={{ width: device.width * scale, height: device.height * scale }}
      onPointerDown={(e) => {
        // Keep the workspace from deselecting / re-activating
        e.stopPropagation();
        if (active) onSelectElement(null);
        else onActivate();
      }}
    >
      <StyledDeviceCanvas
        data-testid="device-canvas"
        style={{
          width: device.width,
          height: device.height,
          transform: `scale(${scale})`,
          pointerEvents: active ? undefined : "none",
          backgroundColor: background.color,
        }}
      >
        {media?.type === EStoryMediaType.IMAGE && (
          <StyledBackgroundImage
            src={media.url}
            alt=""
            draggable={false}
            data-testid="background-image"
            style={mediaLayoutStyle}
          />
        )}
        {media?.type === EStoryMediaType.VIDEO && (
          <StyledBackgroundVideo
            key={media.url}
            src={media.url}
            data-testid="background-video"
            style={mediaLayoutStyle}
            autoPlay
            muted
            loop
            playsInline
          />
        )}
        {elements.map((element) => (
          <ResizableElement
            key={element.id}
            label={
              element.type === EStoryElementType.TEXT
                ? element.text
                : element.name
            }
            position={element.position}
            size={element.size}
            rotation={element.rotation}
            aspectRatio={getElementAspectRatio(element)}
            device={device}
            scale={scale}
            selected={active && element.id === selectedElementId}
            onSelect={() => onSelectElement(element.id)}
            onChange={(position, size) =>
              onChangeElementLayout(element.id, position, size)
            }
            onInteractionChange={(interacting) =>
              setInteractingElementId((prev) =>
                interacting ? element.id : prev === element.id ? null : prev
              )
            }
            onSnapChange={setCenterSnap}
          >
            {element.type === EStoryElementType.TEXT && (
              <TextElement element={element} />
            )}
            {element.type === EStoryElementType.IMAGE && (
              <ImageElement element={element} />
            )}
          </ResizableElement>
        ))}
        {centerSnap.x && (
          <StyledCenterGuide
            data-testid="center-guide-vertical"
            $orientation="vertical"
            $scale={scale}
          />
        )}
        {centerSnap.y && (
          <StyledCenterGuide
            data-testid="center-guide-horizontal"
            $orientation="horizontal"
            $scale={scale}
          />
        )}
        {showSafeZone && (
          <>
            <StyledUnsafeArea
              data-testid="unsafe-area-top"
              style={{ top: 0, height: safeZone.top }}
            />
            <StyledUnsafeArea
              data-testid="unsafe-area-bottom"
              style={{ top: safeZone.bottom, bottom: 0 }}
            />
          </>
        )}
      </StyledDeviceCanvas>
    </StyledDeviceFrame>
  );
}
