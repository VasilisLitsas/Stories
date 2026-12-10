import { faImage, faPlus, faVideo } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Button,
  EButtonAppearance,
  EButtonSizes,
} from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { ConfirmationModal } from "@xm-package-katana-ui/modals";
import { useLayoutEffect, useRef, useState } from "react";

import {
  IDevice,
  IPosition,
  ISize,
  IStory,
  IStoryBackgroundMedia,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import DeviceCanvas, { ICanvasPlayback } from "../DeviceCanvas/DeviceCanvas";
import UploadMediaModal from "../UploadMediaModal/UploadMediaModal";
import StoryOrderDropdown from "./StoryOrderDropdown";
import {
  EDGE_SPACE,
  SCROLLBAR_ALLOWANCE,
  STORY_ACTIONS_GAP,
  STORY_ACTIONS_HEIGHT,
  STORY_GAP,
  StyledAddStoryCanvas,
  StyledAddStoryOption,
  StyledAddStoryOptions,
  StyledLeadingSpacer,
  StyledOptionIcon,
  StyledOptionIcons,
  StyledStoryActions,
  StyledStoryGroupScroller,
  StyledStorySlot,
  StyledTrailingSpacer,
  VERTICAL_PADDING,
} from "./StoryGroupCanvasStyles";

interface IProps {
  device: IDevice;
  stories: IStory[];
  activeStoryId: string;
  activeStoryPlayback: ICanvasPlayback;
  selectedElementId: string | null;
  onActivateStory(id: string): void;
  onSelectElement(id: string | null): void;
  onChangeElementLayout(id: string, position: IPosition, size: ISize): void;
  onAddStory(backgroundMedia?: IStoryBackgroundMedia): void;
  onDuplicateStory(id: string): void;
  onDeleteStory(id: string): void;
  onMoveStory(id: string, toIndex: number): void;
}

export default function StoryGroupCanvas(props: IProps) {
  const {
    activeStoryId,
    activeStoryPlayback,
    device,
    onActivateStory,
    onAddStory,
    onChangeElementLayout,
    onDeleteStory,
    onDuplicateStory,
    onMoveStory,
    onSelectElement,
    selectedElementId,
    stories,
  } = props;

  const scrollerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef(new Map<string, HTMLDivElement>());
  const activeStoryIdRef = useRef(activeStoryId);
  const hasScrolledRef = useRef(false);
  const [scale, setScale] = useState(1);
  const [showUploadMediaModal, setShowUploadMediaModal] = useState(false);
  const [storyIdToDelete, setStoryIdToDelete] = useState<string | null>(null);
  const storyToDeleteNumber =
    stories.findIndex(({ id }) => id === storyIdToDelete) + 1;

  activeStoryIdRef.current = activeStoryId;

  const centerActiveStory = (behavior: ScrollBehavior) => {
    const scroller = scrollerRef.current;
    const slot = slotRefs.current.get(activeStoryIdRef.current);
    if (!scroller || !slot) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const slotRect = slot.getBoundingClientRect();
    scroller.scrollTo({
      left:
        scroller.scrollLeft +
        (slotRect.left + slotRect.width / 2) -
        (scrollerRect.left + scroller.clientWidth / 2),
      behavior,
    });
  };

  // Scale the stories down (never up) so they fit the available height
  // and a single story always fits the available width
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const updateScale = () => {
      const { height, width } = scroller.getBoundingClientRect();
      const availableHeight =
        height -
        VERTICAL_PADDING * 2 -
        SCROLLBAR_ALLOWANCE -
        STORY_ACTIONS_HEIGHT -
        STORY_ACTIONS_GAP;
      const availableWidth = width - (EDGE_SPACE + STORY_GAP) * 2;
      setScale(
        Math.max(
          0.1,
          Math.min(
            1,
            availableHeight / device.height,
            availableWidth / device.width
          )
        )
      );
    };

    updateScale();
    const observer = new ResizeObserver(() => {
      updateScale();
      // Wait for the new scale to be laid out before re-centering
      requestAnimationFrame(() => centerActiveStory("auto"));
    });
    observer.observe(scroller);

    return () => observer.disconnect();
  }, [device.width, device.height]);

  // Center the active story whenever it changes, moves, or stories are added / removed
  const activeStoryIndex = stories.findIndex(({ id }) => id === activeStoryId);
  useLayoutEffect(() => {
    centerActiveStory(hasScrolledRef.current ? "smooth" : "auto");
    hasScrolledRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeStoryId, activeStoryIndex, stories.length]);

  const storyWidth = device.width * scale;
  const storyHeight = device.height * scale;
  const canDelete = stories.length > 1;

  return (
    <StyledStoryGroupScroller
      ref={scrollerRef}
      data-testid="story-group-canvas"
      onPointerDown={() => onSelectElement(null)}
    >
      {/* Leaves enough room on the left so the first story can be centered */}
      <StyledLeadingSpacer
        style={{
          flexBasis: `max(${EDGE_SPACE}px, calc(50% - ${
            storyWidth / 2 + STORY_GAP
          }px))`,
        }}
      />

      {stories.map((story, index) => {
        const active = story.id === activeStoryId;

        return (
          <StyledStorySlot
            key={story.id}
            aria-label={`Story ${index + 1}`}
            ref={(node) => {
              if (node) slotRefs.current.set(story.id, node);
              else slotRefs.current.delete(story.id);
            }}
          >
            <StyledStoryActions
              style={{ visibility: active ? "visible" : "hidden" }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <div>
                {active && stories.length > 1 && (
                  <StoryOrderDropdown
                    index={index}
                    storyCount={stories.length}
                    onMove={(toIndex) => onMoveStory(story.id, toIndex)}
                  />
                )}
                <Button
                  icon={EIcons.CLONE}
                  title="Duplicate story"
                  appearance={EButtonAppearance.dark}
                  size={EButtonSizes.SMALL}
                  onClick={() => onDuplicateStory(story.id)}
                />
              </div>
              <Button
                icon={EIcons.TRASH_CAN}
                title={
                  canDelete
                    ? "Delete story"
                    : "A story group needs at least one story"
                }
                appearance={EButtonAppearance.danger}
                size={EButtonSizes.SMALL}
                disabled={!canDelete}
                onClick={() => {
                  // Keeps the editor's Delete shortcut from removing the
                  // selected element while the confirmation is open
                  onSelectElement(null);
                  setStoryIdToDelete(story.id);
                }}
              />
            </StyledStoryActions>

            <DeviceCanvas
              device={device}
              scale={scale}
              background={story.settings.background}
              elements={story.elements}
              active={active}
              playback={active ? activeStoryPlayback : undefined}
              selectedElementId={selectedElementId}
              onActivate={() => onActivateStory(story.id)}
              onSelectElement={onSelectElement}
              onChangeElementLayout={onChangeElementLayout}
            />
          </StyledStorySlot>
        );
      })}

      <StyledStorySlot>
        <div style={{ height: STORY_ACTIONS_HEIGHT }} />
        <StyledAddStoryCanvas
          role="group"
          aria-label="Add story"
          data-testid="add-story-canvas"
          style={{ width: storyWidth, height: storyHeight }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <FontAwesomeIcon
            icon={faPlus}
            style={{ fontSize: Math.max(24, storyWidth * 0.2) }}
          />
          <StyledAddStoryOptions>
            <StyledAddStoryOption
              type="button"
              onClick={() => setShowUploadMediaModal(true)}
            >
              <StyledOptionIcons aria-hidden>
                <StyledOptionIcon>
                  <FontAwesomeIcon icon={faImage} />
                </StyledOptionIcon>
                <StyledOptionIcon>
                  <FontAwesomeIcon icon={faVideo} />
                </StyledOptionIcon>
              </StyledOptionIcons>
              <span>Upload media</span>
            </StyledAddStoryOption>
            <StyledAddStoryOption type="button" onClick={() => onAddStory()}>
              <StyledOptionIcons aria-hidden>
                <StyledOptionIcon>
                  <FontAwesomeIcon icon={faPlus} />
                </StyledOptionIcon>
              </StyledOptionIcons>
              <span>Blank Story</span>
            </StyledAddStoryOption>
          </StyledAddStoryOptions>
        </StyledAddStoryCanvas>
      </StyledStorySlot>

      {storyIdToDelete && storyToDeleteNumber > 0 && (
        <ConfirmationModal
          dataTestId="delete-story-confirmation"
          subtitle={`Story ${storyToDeleteNumber} and all of its elements will be permanently deleted. Do you want to continue?`}
          onClose={() => setStoryIdToDelete(null)}
          onConfirm={() => {
            onDeleteStory(storyIdToDelete);
            setStoryIdToDelete(null);
          }}
        />
      )}

      {showUploadMediaModal && (
        <UploadMediaModal
          onClose={() => setShowUploadMediaModal(false)}
          onUpload={(media) => {
            setShowUploadMediaModal(false);
            onAddStory(media);
          }}
        />
      )}

      {/* Sized so that the last story sits in the middle of the workspace;
          on narrow workspaces the add story canvas overflows to the right */}
      <StyledTrailingSpacer
        style={{
          flexBasis: `max(${EDGE_SPACE}px, calc(50% - ${
            storyWidth * 1.5 + STORY_GAP * 2
          }px))`,
        }}
      />
    </StyledStoryGroupScroller>
  );
}
