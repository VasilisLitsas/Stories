import RangeSlider from "../../../../ReusableComponents/CustomComponents/RangeSlider/RangeSlider";
import { TIMING_STEP_MS } from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  formatSeconds,
  resolveElementTiming,
  toElementTiming,
} from "../../../../ReusableMaterial/Functions/storyTiming";
import { IElementTiming } from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledFieldLabel,
  StyledSettingsSection,
  StyledSettingsSectionTitle,
} from "./ElementSettingsStyles";

interface IProps {
  timing: IElementTiming;
  storyDurationMs: number;
  onChange(timing: IElementTiming): void;
}

export default function ElementDurationSettings(props: IProps) {
  const { onChange, storyDurationMs, timing } = props;
  const { end, start } = resolveElementTiming(timing, storyDurationMs);

  return (
    <StyledSettingsSection>
      <StyledSettingsSectionTitle>Duration</StyledSettingsSectionTitle>
      <RangeSlider
        label="Element duration"
        min={0}
        max={storyDurationMs}
        step={TIMING_STEP_MS}
        minGap={TIMING_STEP_MS}
        start={start}
        end={end}
        formatValue={formatSeconds}
        onChange={(newStart, newEnd) =>
          onChange(toElementTiming(newStart, newEnd, storyDurationMs))
        }
      />
      <StyledFieldLabel data-testid="element-duration-text">
        Visible from {formatSeconds(start)} to {formatSeconds(end)} of{" "}
        {formatSeconds(storyDurationMs)}
      </StyledFieldLabel>
    </StyledSettingsSection>
  );
}
