import { Dispatch, SetStateAction } from "react";
import { useOutletContext } from "react-router";

import { IStoryGroup } from "../../ReusableMaterial/Interfaces/IStory";

// Story group state lives in StoryCreationPageLayout so the top bar can access it
export interface IStoryCreationContext {
  storyGroup: IStoryGroup;
  setStoryGroup: Dispatch<SetStateAction<IStoryGroup>>;
  // The editor pauses its own playback while the preview is open
  isPreviewOpen: boolean;
}

export const useStoryCreationContext = () =>
  useOutletContext<IStoryCreationContext>();
