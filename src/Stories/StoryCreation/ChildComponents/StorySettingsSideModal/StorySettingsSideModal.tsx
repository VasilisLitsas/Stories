import { Tabs } from "@xm-package-katana-ui/layouts";
import { SideModal } from "@xm-package-katana-ui/modals";
import { useState } from "react";

import { EBackgroundPosition } from "../../../../ReusableMaterial/Enums/EStoryMediaTypes";
import { IStoryPlaybackControls } from "../../../../ReusableMaterial/Hooks/useStoryPlayback";
import {
  IElementTiming,
  IStorySettings,
  TStoryElement,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import GeneralStorySettings from "./GeneralStorySettings";

interface IProps {
  settings: IStorySettings;
  appendTo: HTMLDivElement;
  onChange(changes: Partial<IStorySettings>): void;
  onPreviewBackgroundPosition(position: EBackgroundPosition | null): void;
  elements: TStoryElement[];
  playback: IStoryPlaybackControls;
  onElementTimingChange(id: string, timing: IElementTiming): void;
}

// Shown on the right whenever no story element is selected
export default function StorySettingsSideModal(props: IProps) {
  const {
    appendTo,
    elements,
    onChange,
    onElementTimingChange,
    onPreviewBackgroundPosition,
    playback,
    settings,
  } = props;
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    // No title => no close button; story settings are always available
    <SideModal
      onClose={() => {}}
      appendTo={appendTo}
      showBackdrop={false}
      outsideClickDisabled
    >
      <Tabs
        selected={selectedTab}
        onSelect={setSelectedTab}
        items={[
          {
            title: "General",
            content: (
              <GeneralStorySettings
                settings={settings}
                onChange={onChange}
                onPreviewBackgroundPosition={onPreviewBackgroundPosition}
                elements={elements}
                playback={playback}
                onElementTimingChange={onElementTimingChange}
              />
            ),
          },
        ]}
      />
    </SideModal>
  );
}
