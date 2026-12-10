import { NumericInput } from "@xm-package-katana-ui/inputs";
import { ReactNode } from "react";

import { MIN_ELEMENT_SIZE } from "../../../../ReusableMaterial/Constants/storyConstants";
import { normalizeRotation } from "../../../../ReusableMaterial/Functions/storyElements";
import {
  IDevice,
  IPosition,
  ISize,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledSettingsGrid,
  StyledSettingsSection,
  StyledSettingsSectionTitle,
} from "./ElementSettingsStyles";

interface IProps {
  title?: string;
  position: IPosition;
  size: ISize;
  rotation: number;
  // When set, changing the width also changes the height (and vice versa)
  aspectRatio?: number;
  device: IDevice;
  onChange(position: IPosition, size: ISize): void;
  onRotationChange(rotation: number): void;
  // Extra settings rendered at the end of the section
  children?: ReactNode;
}

export default function PositionSizeSettings(props: IProps) {
  const {
    aspectRatio,
    children,
    device,
    onChange,
    onRotationChange,
    position,
    rotation,
    size,
    title = "Position & Size",
  } = props;

  const maxWidth = device.width - position.x;
  const maxHeight = device.height - position.y;

  const fields: {
    label: string;
    value: number;
    min: number;
    max: number;
    apply(value: number): void;
  }[] = [
    {
      label: "X",
      value: position.x,
      min: 0,
      max: device.width - size.width,
      apply: (x) => onChange({ ...position, x }, size),
    },
    {
      label: "Y",
      value: position.y,
      min: 0,
      max: device.height - size.height,
      apply: (y) => onChange({ ...position, y }, size),
    },
    {
      label: "Width",
      value: size.width,
      min: MIN_ELEMENT_SIZE.width,
      max: aspectRatio
        ? Math.floor(Math.min(maxWidth, maxHeight * aspectRatio))
        : maxWidth,
      apply: (width) =>
        onChange(position, {
          width,
          height: aspectRatio ? Math.round(width / aspectRatio) : size.height,
        }),
    },
    {
      label: "Height",
      value: size.height,
      min: MIN_ELEMENT_SIZE.height,
      max: aspectRatio
        ? Math.floor(Math.min(maxHeight, maxWidth / aspectRatio))
        : maxHeight,
      apply: (height) =>
        onChange(position, {
          width: aspectRatio ? Math.round(height * aspectRatio) : size.width,
          height,
        }),
    },
    {
      label: "Rotation",
      value: rotation,
      min: 0,
      max: 359,
      apply: (value) => onRotationChange(normalizeRotation(value)),
    },
  ];

  return (
    <StyledSettingsSection>
      <StyledSettingsSectionTitle>{title}</StyledSettingsSectionTitle>
      <StyledSettingsGrid>
        {fields.map(({ apply, label, max, min, value }) => (
          <NumericInput
            key={label}
            label={label}
            min={min}
            max={max}
            format="n0"
            value={value}
            onChange={(e) => {
              if (e.value != null) apply(Math.round(e.value));
            }}
          />
        ))}
      </StyledSettingsGrid>
      {children}
    </StyledSettingsSection>
  );
}
