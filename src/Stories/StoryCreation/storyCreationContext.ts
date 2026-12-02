import { Dispatch, SetStateAction } from "react";
import { useOutletContext } from "react-router";

import { IStory } from "../../ReusableMaterial/Interfaces/IStory";

// Story state lives in StoryCreationPageLayout so the top bar can access it
export interface IStoryCreationContext {
  story: IStory;
  setStory: Dispatch<SetStateAction<IStory>>;
}

export const useStoryCreationContext = () =>
  useOutletContext<IStoryCreationContext>();
