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
import { StyledDeviceCanvas, StyledDeviceFrame } from "./DeviceCanvasStyles";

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
            selected={active && element.id === selectedElementId}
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
  );
}
