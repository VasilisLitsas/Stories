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
import StoryPreview from "../StoryPreview/StoryPreview";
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
  // The last story is the one being edited by default
  const [activeStoryId, setActiveStoryId] = useState(
    () => storyGroup.stories[storyGroup.stories.length - 1].id
  );
  const [showPreview, setShowPreview] = useState(false);
  const outletContext: IStoryCreationContext = {
    storyGroup,
    setStoryGroup,
    activeStoryId,
    setActiveStoryId,
    isPreviewOpen: showPreview,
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
        onPreview={() => setShowPreview(true)}
      />
      <StoryCreationSideBar />
      <StyledMainContent>
        <Outlet context={outletContext} />
      </StyledMainContent>
      {showPreview && (
        <StoryPreview
          storyGroup={storyGroup}
          initialStoryId={activeStoryId}
          onClose={() => setShowPreview(false)}
        />
      )}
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
