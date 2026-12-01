import { useLayoutEffect, useRef, useState } from "react";

import { EStoryElementType } from "../../../../ReusableMaterial/Enums/EStoryElementTypes";
import {
  IDevice,
  IPosition,
  ISize,
  IStoryBackground,
  TStoryElement,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import ResizableElement from "../ResizableElement/ResizableElement";
import TextElement from "../TextElement/TextElement";
import {
  StyledCanvasArea,
  StyledDeviceCanvas,
  StyledDeviceFrame,
} from "./DeviceCanvasStyles";

interface IProps {
  device: IDevice;
  background: IStoryBackground;
  elements: TStoryElement[];
  selectedElementId: string | null;
  onSelectElement(id: string | null): void;
  onChangeElementLayout(id: string, position: IPosition, size: ISize): void;
}

const CANVAS_AREA_PADDING = 32;

export default function DeviceCanvas(props: IProps) {
  const {
    background,
    device,
    elements,
    onChangeElementLayout,
    onSelectElement,
    selectedElementId,
  } = props;

  const areaRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Scale the device down (never up) so it always fits the available space
  useLayoutEffect(() => {
    const area = areaRef.current;
    if (!area) return;

    const updateScale = () => {
      const availableWidth = area.clientWidth - CANVAS_AREA_PADDING * 2;
      const availableHeight = area.clientHeight - CANVAS_AREA_PADDING * 2;
      setScale(
        Math.max(
          0.1,
          Math.min(
            1,
            availableWidth / device.width,
            availableHeight / device.height
          )
        )
      );
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(area);

    return () => observer.disconnect();
  }, [device.width, device.height]);

  return (
    <StyledCanvasArea ref={areaRef} onPointerDown={() => onSelectElement(null)}>
      <StyledDeviceFrame
        style={{ width: device.width * scale, height: device.height * scale }}
      >
        <StyledDeviceCanvas
          data-testid="device-canvas"
          style={{
            width: device.width,
            height: device.height,
            transform: `scale(${scale})`,
            backgroundColor: background.color,
            backgroundImage: background.image
              ? `url("${background.image.url}")`
              : undefined,
          }}
        >
          {elements.map((element) => (
            <ResizableElement
              key={element.id}
              label={
                element.type === EStoryElementType.TEXT
                  ? element.text
                  : element.type
              }
              position={element.position}
              size={element.size}
              device={device}
              scale={scale}
              selected={element.id === selectedElementId}
              onSelect={() => onSelectElement(element.id)}
              onChange={(position, size) =>
                onChangeElementLayout(element.id, position, size)
              }
            >
              {element.type === EStoryElementType.TEXT && (
                <TextElement element={element} />
              )}
            </ResizableElement>
          ))}
        </StyledDeviceCanvas>
      </StyledDeviceFrame>
    </StyledCanvasArea>
  );
}
