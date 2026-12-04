import { createDefaultStorySettings } from "../Constants/storyConstants";
import { EDeviceTypes } from "../Enums/EDeviceTypes";
import { IStory, IStoryGroup } from "../Interfaces/IStory";

export const createStory = (): IStory => ({
  id: crypto.randomUUID(),
  settings: createDefaultStorySettings(),
  elements: [],
});

export const createStoryGroup = (
  device: EDeviceTypes = EDeviceTypes.SMALL
): IStoryGroup => ({
  device,
  stories: [createStory()],
});

// Deep copy with fresh ids so the copy can be edited independently
export const duplicateStory = (story: IStory): IStory => {
  const copy = structuredClone(story);
  return {
    ...copy,
    id: crypto.randomUUID(),
    elements: copy.elements.map((el) => ({ ...el, id: crypto.randomUUID() })),
  };
};
