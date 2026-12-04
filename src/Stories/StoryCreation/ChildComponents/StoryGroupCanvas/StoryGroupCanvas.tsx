import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Button,
  EButtonAppearance,
  EButtonSizes,
} from "@xm-package-katana-ui/buttons";
import { EIcons } from "@xm-package-katana-ui/icons";
import { useLayoutEffect, useRef, useState } from "react";

import {
  IDevice,
  IPosition,
  ISize,
  IStory,
} from "../../../../ReusableMaterial/Interfaces/IStory";
import DeviceCanvas from "../DeviceCanvas/DeviceCanvas";
import {
  EDGE_SPACE,
  SCROLLBAR_ALLOWANCE,
  STORY_ACTIONS_GAP,
  STORY_ACTIONS_HEIGHT,
  STORY_GAP,
  StyledAddStoryCanvas,
  StyledLeadingSpacer,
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
  selectedElementId: string | null;
  onActivateStory(id: string): void;
  onSelectElement(id: string | null): void;
  onChangeElementLayout(id: string, position: IPosition, size: ISize): void;
  onAddStory(): void;
  onDuplicateStory(id: string): void;
  onDeleteStory(id: string): void;
}

export default function StoryGroupCanvas(props: IProps) {
  const {
    activeStoryId,
    device,
    onActivateStory,
    onAddStory,
    onChangeElementLayout,
    onDeleteStory,
    onDuplicateStory,
    onSelectElement,
    selectedElementId,
    stories,
  } = props;

  const scrollerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef(new Map<string, HTMLDivElement>());
  const activeStoryIdRef = useRef(activeStoryId);
  const hasScrolledRef = useRef(false);
  const [scale, setScale] = useState(1);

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

  // Center the active story whenever stories are added / removed
  // (a newly added story is always the active, last one)
  useLayoutEffect(() => {
    centerActiveStory(hasScrolledRef.current ? "smooth" : "auto");
    hasScrolledRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stories.length]);

  const storyWidth = device.width * scale;
  const storyHeight = device.height * scale;
  const canDelete = stories.length > 1;

  return (
    <StyledStoryGroupScroller
      ref={scrollerRef}
      data-testid="story-group-canvas"
      onPointerDown={() => onSelectElement(null)}
    >
      {/* Leaves enough room on the left so the last story can be centered */}
      <StyledLeadingSpacer
        style={{
          flexBasis: `max(${EDGE_SPACE}px, calc(50% - ${
            storyWidth / 2 +
            STORY_GAP +
            (stories.length - 1) * (storyWidth + STORY_GAP)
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
              <Button
                icon={EIcons.CLONE}
                title="Duplicate story"
                appearance={EButtonAppearance.dark}
                size={EButtonSizes.SMALL}
                onClick={() => onDuplicateStory(story.id)}
              />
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
                onClick={() => onDeleteStory(story.id)}
              />
            </StyledStoryActions>

            <DeviceCanvas
              device={device}
              scale={scale}
              background={story.settings.background}
              elements={story.elements}
              active={active}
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
          type="button"
          title="Add story"
          aria-label="Add story"
          style={{ width: storyWidth, height: storyHeight }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onAddStory}
        >
          <FontAwesomeIcon
            icon={faPlus}
            style={{ fontSize: Math.max(24, storyWidth * 0.2) }}
          />
        </StyledAddStoryCanvas>
      </StyledStorySlot>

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
