import { Dispatch, SetStateAction } from "react";
import { useOutletContext } from "react-router";

import { IStoryGroup } from "../../ReusableMaterial/Interfaces/IStory";

// Story group state lives in StoryCreationPageLayout so the top bar can access it
export interface IStoryCreationContext {
  storyGroup: IStoryGroup;
  setStoryGroup: Dispatch<SetStateAction<IStoryGroup>>;
}

export const useStoryCreationContext = () =>
  useOutletContext<IStoryCreationContext>();
