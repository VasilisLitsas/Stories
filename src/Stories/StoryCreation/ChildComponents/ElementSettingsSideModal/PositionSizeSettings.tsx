import { NumericInput } from "@xm-package-katana-ui/inputs";

import { MIN_ELEMENT_SIZE } from "../../../../ReusableMaterial/Constants/storyConstants";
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
  position: IPosition;
  size: ISize;
  device: IDevice;
  onChange(position: IPosition, size: ISize): void;
}

export default function PositionSizeSettings(props: IProps) {
  const { device, onChange, position, size } = props;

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
      max: device.width - position.x,
      apply: (width) => onChange(position, { ...size, width }),
    },
    {
      label: "Height",
      value: size.height,
      min: MIN_ELEMENT_SIZE.height,
      max: device.height - position.y,
      apply: (height) => onChange(position, { ...size, height }),
    },
  ];

  return (
    <StyledSettingsSection>
      <StyledSettingsSectionTitle>Position & Size</StyledSettingsSectionTitle>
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
    </StyledSettingsSection>
  );
}
