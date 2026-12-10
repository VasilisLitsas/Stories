import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";

import { DEVICES } from "../../ReusableMaterial/Constants/storyConstants";
import { ETextVariant } from "../../ReusableMaterial/Enums/EStoryElementTypes";
import {
  EBackgroundPosition,
  EStoryMediaType,
} from "../../ReusableMaterial/Enums/EStoryMediaTypes";
import {
  EStoryToolbarSections,
  STORY_TOOLBAR_SECTION_PARAM,
} from "../../ReusableMaterial/Enums/EStoryToolbarSections";
import {
  constrainToDevice,
  createImageElement,
  createTextElement,
  getElementAspectRatio,
} from "../../ReusableMaterial/Functions/storyElements";
import {
  createStory,
  duplicateStory,
} from "../../ReusableMaterial/Functions/storyGroup";
import { getStoryDurationMs } from "../../ReusableMaterial/Functions/storyTiming";
import {
  IStoryPlaybackControls,
  useStoryPlayback,
} from "../../ReusableMaterial/Hooks/useStoryPlayback";
import {
  IElementTiming,
  IPosition,
  ISize,
  IStory,
  IStoryBackgroundMedia,
  IStoryImageFile,
  IStorySettings,
  TStoryElement,
} from "../../ReusableMaterial/Interfaces/IStory";
import ElementSettingsSideModal from "./ChildComponents/ElementSettingsSideModal/ElementSettingsSideModal";
import ElementsToolbar, {
  TOOLBAR_SECTION_TITLES,
} from "./ChildComponents/ElementsToolbar/ElementsToolbar";
import LeftSideModal from "./ChildComponents/LeftSideModal/LeftSideModal";
import StoryGroupCanvas from "./ChildComponents/StoryGroupCanvas/StoryGroupCanvas";
import StorySettingsSideModal from "./ChildComponents/StorySettingsSideModal/StorySettingsSideModal";
import {
  RIGHT_SIDE_MODAL_WIDTH,
  StyledRightSideModalContainer,
  StyledStoryCreation,
  StyledWorkspace,
} from "./StoryCreationStyles";
import { useStoryCreationContext } from "./storyCreationContext";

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
  const {
    activeStoryId,
    isPreviewOpen,
    setActiveStoryId,
    setStoryGroup,
    storyGroup,
  } = useStoryCreationContext();
  const { stories } = storyGroup;
  const [selectedElementId, setSelectedElementId] = useState<string | null>(
    null
  );
  const [rightSideModalContainer, setRightSideModalContainer] =
    useState<HTMLDivElement | null>(null);

  const device = DEVICES[storyGroup.device];
  const story =
    stories.find(({ id }) => id === activeStoryId) ??
    stories[stories.length - 1];
  const sectionParam = searchParams.get(STORY_TOOLBAR_SECTION_PARAM);
  const activeSection = Object.values(EStoryToolbarSections).find(
    (section) => section === sectionParam
  );
  const selectedElement = useMemo(
    () => story.elements.find((el) => el.id === selectedElementId) ?? null,
    [story.elements, selectedElementId]
  );
  // Hover preview of the background position; only rendered, never saved
  const [previewBackgroundPosition, setPreviewBackgroundPosition] =
    useState<EBackgroundPosition | null>(null);
  const canvasStories = useMemo(() => {
    if (!previewBackgroundPosition) return stories;
    return stories.map((s) => {
      const { media } = s.settings.background;
      if (s.id !== story.id || !media) return s;
      return {
        ...s,
        settings: {
          ...s.settings,
          background: {
            ...s.settings.background,
            media: { ...media, position: previewBackgroundPosition },
          },
        },
      };
    });
  }, [stories, story.id, previewBackgroundPosition]);

  // Playback of the active story; elements animate while it plays
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const storyMedia = story.settings.background.media;
  const storyDurationMs = getStoryDurationMs(story);
  const { clock, seek } = useStoryPlayback({
    storyKey: `${story.id}:${storyMedia?.url ?? ""}`,
    durationMs: storyDurationMs,
    playing: isPlaying,
    muted,
    videoRef,
    onEnded: () => {
      // Back to editing, where every element is visible
      setIsPlaying(false);
      seek(0);
    },
  });

  // Stop playing when the preview opens (adjusting state while rendering,
  // as React recommends over an effect)
  const [wasPreviewOpen, setWasPreviewOpen] = useState(isPreviewOpen);
  if (wasPreviewOpen !== isPreviewOpen) {
    setWasPreviewOpen(isPreviewOpen);
    if (isPreviewOpen) setIsPlaying(false);
  }

  const playbackControls: IStoryPlaybackControls = {
    clock,
    durationMs: storyDurationMs,
    isPlaying,
    muted,
    hasAudio: storyMedia?.type === EStoryMediaType.VIDEO,
    onTogglePlay: () => setIsPlaying((prev) => !prev),
    onToggleMute: () => setMuted((prev) => !prev),
    onSeek: seek,
  };

  const closeLeftToolbar = () =>
    setSearchParams((params) => {
      params.delete(STORY_TOOLBAR_SECTION_PARAM);
      return params;
    });

  // Open the Text toolbar by default; runs only on mount so closing it sticks
  useEffect(() => {
    setSearchParams(
      (params) => {
        if (!params.has(STORY_TOOLBAR_SECTION_PARAM)) {
          params.set(STORY_TOOLBAR_SECTION_PARAM, EStoryToolbarSections.TEXT);
        }
        return params;
      },
      { replace: true }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateActiveStory = useCallback(
    (updater: (prev: IStory) => IStory) =>
      setStoryGroup((prev) => ({
        ...prev,
        stories: prev.stories.map((s) => (s.id === story.id ? updater(s) : s)),
      })),
    [setStoryGroup, story.id]
  );

  const activateStory = (id: string) => {
    // The clock rewinds by itself once the active story changes
    setIsPlaying(false);
    setActiveStoryId(id);
    setSelectedElementId(null);
  };

  const addStory = (backgroundMedia?: IStoryBackgroundMedia) => {
    const newStory = createStory(backgroundMedia);
    setStoryGroup((prev) => ({
      ...prev,
      stories: [...prev.stories, newStory],
    }));
    activateStory(newStory.id);
  };

  const duplicateGroupStory = (id: string) => {
    const source = stories.find((s) => s.id === id);
    if (!source) return;

    const copy = duplicateStory(source);
    setStoryGroup((prev) => {
      const index = prev.stories.findIndex((s) => s.id === id);
      const next = [...prev.stories];
      next.splice(index + 1, 0, copy);
      return { ...prev, stories: next };
    });
    activateStory(copy.id);
  };

  const deleteStory = (id: string) => {
    if (stories.length <= 1) return;

    const index = stories.findIndex((s) => s.id === id);
    const remaining = stories.filter((s) => s.id !== id);
    setStoryGroup((prev) => ({
      ...prev,
      stories: prev.stories.filter((s) => s.id !== id),
    }));
    if (id === story.id) {
      // Prefer the previous story, like the one that was next to it
      activateStory(remaining[Math.max(0, index - 1)].id);
    }
  };

  const moveStory = (id: string, toIndex: number) =>
    setStoryGroup((prev) => {
      const fromIndex = prev.stories.findIndex((s) => s.id === id);
      if (fromIndex === -1 || fromIndex === toIndex) return prev;
      const next = [...prev.stories];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return { ...prev, stories: next };
    });

  const updateStorySettings = (changes: Partial<IStorySettings>) =>
    updateActiveStory((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...changes },
    }));

  const updateElement = useCallback(
    (id: string, changes: Partial<TStoryElement>) =>
      updateActiveStory((prev) => ({
        ...prev,
        elements: prev.elements.map((el) =>
          el.id === id ? ({ ...el, ...changes } as TStoryElement) : el
        ),
      })),
    [updateActiveStory]
  );

  // Reads the element from the latest state so a queued aspect ratio change is respected
  const updateElementTiming = (id: string, timing: IElementTiming) =>
    updateElement(id, { timing });

  const updateElementLayout = useCallback(
    (id: string, position: IPosition, size: ISize) =>
      updateActiveStory((prev) => ({
        ...prev,
        elements: prev.elements.map((el) =>
          el.id === id
            ? ({
                ...el,
                ...constrainToDevice(
                  position,
                  size,
                  device,
                  getElementAspectRatio(el)
                ),
              } as TStoryElement)
            : el
        ),
      })),
    [updateActiveStory, device]
  );

  const deleteElement = useCallback(
    (id: string) => {
      updateActiveStory((prev) => ({
        ...prev,
        elements: prev.elements.filter((el) => el.id !== id),
      }));
      setSelectedElementId(null);
    },
    [updateActiveStory]
  );

  const addElement = (element: TStoryElement) => {
    updateActiveStory((prev) => ({
      ...prev,
      elements: [...prev.elements, element],
    }));
    setSelectedElementId(element.id);
  };

  const addTextElement = (variant: ETextVariant) =>
    addElement(createTextElement(variant, device, story.elements));

  const addImageElement = (image: IStoryImageFile) =>
    addElement(createImageElement(image, device, story.elements));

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
          <ElementsToolbar
            section={activeSection}
            onAddText={addTextElement}
            onAddImage={addImageElement}
          />
        </LeftSideModal>
      )}

      <StyledWorkspace $rightOffset={RIGHT_SIDE_MODAL_WIDTH}>
        <StoryGroupCanvas
          device={device}
          stories={canvasStories}
          activeStoryId={story.id}
          activeStoryPlayback={{
            clock,
            playing: isPlaying,
            durationMs: storyDurationMs,
            videoRef,
          }}
          selectedElementId={selectedElementId}
          onActivateStory={activateStory}
          onSelectElement={setSelectedElementId}
          onChangeElementLayout={updateElementLayout}
          onAddStory={addStory}
          onDuplicateStory={duplicateGroupStory}
          onDeleteStory={deleteStory}
          onMoveStory={moveStory}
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
            storyDurationMs={storyDurationMs}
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
            onPreviewBackgroundPosition={setPreviewBackgroundPosition}
            elements={story.elements}
            playback={playbackControls}
            onElementTimingChange={updateElementTiming}
          />
        ))}
    </StyledStoryCreation>
  );
}
