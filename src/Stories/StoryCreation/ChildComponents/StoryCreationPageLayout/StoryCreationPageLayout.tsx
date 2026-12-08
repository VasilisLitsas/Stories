import { ConfirmationModal } from "@xm-package-katana-ui/modals";
import { useState } from "react";
import { Outlet } from "react-router";

import { DEVICES } from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  changeStoryGroupDevice,
  createStoryGroup,
} from "../../../../ReusableMaterial/Functions/storyGroup";
import { IStoryGroup } from "../../../../ReusableMaterial/Interfaces/IStory";
import { IStoryCreationContext } from "../../storyCreationContext";
import {
  StyledMainContent,
  StyledStoryCreationLayout,
} from "./StoryCreationPageLayoutStyles";
import StoryCreationSideBar from "./StoryCreationSideBar";
import StoryCreationTopBar from "./StoryCreationTopBar";

export default function StoryCreationPageLayout() {
  const [storyGroup, setStoryGroup] = useState<IStoryGroup>(() =>
    createStoryGroup(),
  );
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);
  const outletContext: IStoryCreationContext = {
    storyGroup,
    setStoryGroup,
  };

  // TODO: replace with the actual save / exit flows
  const handleSave = () => console.log(JSON.stringify(storyGroup, null, 2));
  const handleExit = () => location.reload();

  return (
    <StyledStoryCreationLayout>
      <StoryCreationTopBar
        device={DEVICES[storyGroup.device]}
        onChangeDevice={(device) =>
          setStoryGroup((prev) => changeStoryGroupDevice(prev, device))
        }
        onExit={() => setShowExitConfirmation(true)}
        onSave={handleSave}
      />
      <StoryCreationSideBar />
      <StyledMainContent>
        <Outlet context={outletContext} />
      </StyledMainContent>
      {showExitConfirmation && (
        <ConfirmationModal
          subtitle="Any unsaved changes that will be lost. Do you want to exit?"
          onClose={() => setShowExitConfirmation(false)}
          onConfirm={handleExit}
        />
      )}
    </StyledStoryCreationLayout>
  );
}
