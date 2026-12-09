import { DateTimePicker } from "@xm-package-katana-ui/date-inputs";
import { EIcons, Icon } from "@xm-package-katana-ui/icons";
import { Input, Switch } from "@xm-package-katana-ui/inputs";
import { Tooltip } from "@xm-package-katana-ui/popups";

import { EBackgroundPosition } from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import {
  IStoryBackground,
  IStorySettings,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import { StyledSettingsSection } from "../ElementSettingsSideModal/ElementSettingsStyles";
import BackgroundSettings from "./BackgroundSettings";

interface IProps {
  settings: IStorySettings;
  onChange(changes: Partial<IStorySettings>): void;
  onPreviewBackgroundPosition(position: EBackgroundPosition | null): void;
}

const toDate = (value: string | null) => (value ? new Date(value) : null);

export default function GeneralStorySettings(props: IProps) {
  const { onChange, onPreviewBackgroundPosition, settings } = props;
  const startDate = toDate(settings.startDate);
  const endDate = toDate(settings.endDate);

  const handleBackgroundChange = (changes: Partial<IStoryBackground>) =>
    onChange({ background: { ...settings.background, ...changes } });

  return (
    <>
      <StyledSettingsSection>
        <Switch
          label="Story Status"
          inline
          checked={settings.isActive}
          onChange={(e) => onChange({ isActive: e.value })}
        />
        <Input
          label="Story Title"
          placeholder="Enter your story title"
          value={settings.title}
          onChange={(e) => onChange({ title: e.target.value ?? "" })}
        />
        <Input
          label="Story Name"
          placeholder="Enter your story name"
          value={settings.name}
          actions={
            <Tooltip
              content={() => (
                <div>Internal name used to identify the story.</div>
              )}
            >
              <span title="Story Name info">
                <Icon icon={EIcons.INFO_CIRCLE} />
              </span>
            </Tooltip>
          }
          onChange={(e) => onChange({ name: e.target.value ?? "" })}
        />
        <Input
          label="Alt text"
          placeholder="Enter your story alt text"
          value={settings.altText}
          onChange={(e) => onChange({ altText: e.target.value ?? "" })}
        />
        <DateTimePicker
          label="Start Date"
          format="yyyy-MM-dd HH:mm"
          value={startDate}
          max={endDate ?? undefined}
          onChange={(e) =>
            onChange({ startDate: e.value ? e.value.toISOString() : null })
          }
        />
        <DateTimePicker
          label="End Date"
          optional
          format="yyyy-MM-dd HH:mm"
          placeholder="End date"
          value={endDate}
          min={startDate ?? undefined}
          onChange={(e) =>
            onChange({ endDate: e.value ? e.value.toISOString() : null })
          }
        />
      </StyledSettingsSection>

      <BackgroundSettings
        background={settings.background}
        onChange={handleBackgroundChange}
        onPreviewPosition={onPreviewBackgroundPosition}
      />
    </>
  );
}
