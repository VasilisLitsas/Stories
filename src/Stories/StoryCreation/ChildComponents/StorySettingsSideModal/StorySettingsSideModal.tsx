import { Tabs } from "@xm-package-katana-ui/layouts";
import { SideModal } from "@xm-package-katana-ui/modals";
import { useState } from "react";

import { IStorySettings } from "../../../../ReusableMaterial/Interfaces/IStory";
import GeneralStorySettings from "./GeneralStorySettings";

interface IProps {
  settings: IStorySettings;
  onChange(changes: Partial<IStorySettings>): void;
}

// Shown on the right whenever no story element is selected
export default function StorySettingsSideModal(props: IProps) {
  const { onChange, settings } = props;
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    // No title => no close button; story settings are always available
    <SideModal onClose={() => {}} showBackdrop={false} outsideClickDisabled>
      <Tabs
        selected={selectedTab}
        onSelect={setSelectedTab}
        items={[
          {
            title: "General",
            content: (
              <GeneralStorySettings settings={settings} onChange={onChange} />
            ),
          },
        ]}
      />
    </SideModal>
  );
}
