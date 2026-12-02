import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import {
  createDefaultStorySettings,
  DEVICES,
} from "../../ReusableMaterial/Constants/storyConstants";
import { EDeviceTypes } from "../../ReusableMaterial/Enums/EDeviceTypes";
import { ETextVariant } from "../../ReusableMaterial/Enums/EStoryElementTypes";
import {
  EStoryToolbarSections,
  STORY_TOOLBAR_SECTION_PARAM,
} from "../../ReusableMaterial/Enums/EStoryToolbarSections";
import {
  constrainToDevice,
  createTextElement,
} from "../../ReusableMaterial/Functions/storyElements";
import {
  IPosition,
  ISize,
  IStory,
  IStorySettings,
  TStoryElement,
} from "../../ReusableMaterial/Interfaces/IStory";
import DeviceCanvas from "./ChildComponents/DeviceCanvas/DeviceCanvas";
import { StyledDeviceLabel } from "./ChildComponents/DeviceCanvas/DeviceCanvasStyles";
import ElementSettingsSideModal from "./ChildComponents/ElementSettingsSideModal/ElementSettingsSideModal";
import ElementsToolbar, {
  TOOLBAR_SECTION_TITLES,
} from "./ChildComponents/ElementsToolbar/ElementsToolbar";
import LeftSideModal from "./ChildComponents/LeftSideModal/LeftSideModal";
import StorySettingsSideModal from "./ChildComponents/StorySettingsSideModal/StorySettingsSideModal";
import {
  RIGHT_SIDE_MODAL_WIDTH,
  StyledRightSideModalContainer,
  StyledStoryCreation,
  StyledWorkspace,
} from "./StoryCreationStyles";

const isEditableTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

const ARROW_KEY_DELTAS: Record<string, IPosition> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

export default function StoryCreation() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [story, setStory] = useState<IStory>({
    device: EDeviceTypes.SMALL,
    settings: createDefaultStorySettings(),
    elements: [],
  });
  const [selectedElementId, setSelectedElementId] = useState<string | null>(
    null
  );
  const [rightSideModalContainer, setRightSideModalContainer] =
    useState<HTMLDivElement | null>(null);

  const device = DEVICES[story.device];
  const sectionParam = searchParams.get(STORY_TOOLBAR_SECTION_PARAM);
  const activeSection = Object.values(EStoryToolbarSections).find(
    (section) => section === sectionParam
  );
  const selectedElement = useMemo(
    () => story.elements.find((el) => el.id === selectedElementId) ?? null,
    [story.elements, selectedElementId]
  );

  const closeLeftToolbar = () =>
    setSearchParams((params) => {
      params.delete(STORY_TOOLBAR_SECTION_PARAM);
      return params;
    });

  const updateStorySettings = (changes: Partial<IStorySettings>) =>
    setStory((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...changes },
    }));

  const updateElement = useCallback(
    (id: string, changes: Partial<TStoryElement>) =>
      setStory((prev) => ({
        ...prev,
        elements: prev.elements.map((el) =>
          el.id === id ? ({ ...el, ...changes } as TStoryElement) : el
        ),
      })),
    []
  );

  const updateElementLayout = useCallback(
    (id: string, position: IPosition, size: ISize) =>
      updateElement(id, constrainToDevice(position, size, device)),
    [updateElement, device]
  );

  const deleteElement = useCallback((id: string) => {
    setStory((prev) => ({
      ...prev,
      elements: prev.elements.filter((el) => el.id !== id),
    }));
    setSelectedElementId(null);
  }, []);

  const addTextElement = (variant: ETextVariant) => {
    const element = createTextElement(variant, device, story.elements);
    setStory((prev) => ({ ...prev, elements: [...prev.elements, element] }));
    setSelectedElementId(element.id);
  };

  useEffect(() => {
    if (!selectedElement) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;

      if (e.key === "Escape") {
        setSelectedElementId(null);
      } else if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        deleteElement(selectedElement.id);
      } else if (ARROW_KEY_DELTAS[e.key]) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const delta = ARROW_KEY_DELTAS[e.key];
        updateElementLayout(
          selectedElement.id,
          {
            x: selectedElement.position.x + delta.x * step,
            y: selectedElement.position.y + delta.y * step,
          },
          selectedElement.size
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedElement, deleteElement, updateElementLayout]);

  return (
    <StyledStoryCreation>
      {activeSection && (
        <LeftSideModal
          key={activeSection}
          title={TOOLBAR_SECTION_TITLES[activeSection]}
          onClose={closeLeftToolbar}
        >
          <ElementsToolbar section={activeSection} onAddText={addTextElement} />
        </LeftSideModal>
      )}

      <StyledWorkspace $rightOffset={RIGHT_SIDE_MODAL_WIDTH}>
        {/* Placeholder for the upcoming device selector */}
        <StyledDeviceLabel>
          {device.label} <span>{device.ratioLabel}</span>
        </StyledDeviceLabel>
        <DeviceCanvas
          device={device}
          background={story.settings.background}
          elements={story.elements}
          selectedElementId={selectedElementId}
          onSelectElement={setSelectedElementId}
          onChangeElementLayout={updateElementLayout}
        />
      </StyledWorkspace>

      <StyledRightSideModalContainer ref={setRightSideModalContainer} />

      {/* SideModal reads `appendTo` only on mount, so wait for the container */}
      {rightSideModalContainer &&
        (selectedElement ? (
          <ElementSettingsSideModal
            appendTo={rightSideModalContainer}
            element={selectedElement}
            device={device}
            onClose={() => setSelectedElementId(null)}
            onDelete={() => deleteElement(selectedElement.id)}
            onUpdate={(changes) => updateElement(selectedElement.id, changes)}
            onLayoutChange={(position, size) =>
              updateElementLayout(selectedElement.id, position, size)
            }
          />
        ) : (
          <StorySettingsSideModal
            appendTo={rightSideModalContainer}
            settings={story.settings}
            onChange={updateStorySettings}
          />
        ))}
    </StyledStoryCreation>
  );
}
