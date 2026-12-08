import {
  createDefaultStorySettings,
  DEFAULT_DEVICE,
  DEVICES,
} from "../Constants/storyConstants";
import { EDeviceTypes } from "../Enums/EDeviceTypes";
import { IStory, IStoryGroup, TStoryElement } from "../Interfaces/IStory";
import { constrainToDevice } from "./storyElements";

export const createStory = (): IStory => ({
  id: crypto.randomUUID(),
  settings: createDefaultStorySettings(),
  elements: [],
});

export const createStoryGroup = (
  device: EDeviceTypes = DEFAULT_DEVICE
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

// All stories share the group's device, so every element is re-fitted into the new bounds
export const changeStoryGroupDevice = (
  group: IStoryGroup,
  deviceType: EDeviceTypes
): IStoryGroup => {
  const device = DEVICES[deviceType];
  return {
    ...group,
    device: deviceType,
    stories: group.stories.map((story) => ({
      ...story,
      elements: story.elements.map(
        (el) =>
          ({
            ...el,
            ...constrainToDevice(el.position, el.size, device),
          }) as TStoryElement
      ),
    })),
  };
};
