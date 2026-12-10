import { Dispatch, SetStateAction } from "react";
import { useOutletContext } from "react-router";

import { IStoryGroup } from "../../ReusableMaterial/Interfaces/IStory";

// Story group state lives in StoryCreationPageLayout so the top bar can access it
export interface IStoryCreationContext {
  storyGroup: IStoryGroup;
  setStoryGroup: Dispatch<SetStateAction<IStoryGroup>>;
  // Lives here too so the preview can start from the story being edited
  activeStoryId: string;
  setActiveStoryId: Dispatch<SetStateAction<string>>;
  // The editor pauses its own playback while the preview is open
  isPreviewOpen: boolean;
}

export const useStoryCreationContext = () =>
  useOutletContext<IStoryCreationContext>();
