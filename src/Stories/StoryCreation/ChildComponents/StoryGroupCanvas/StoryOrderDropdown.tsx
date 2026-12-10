import { faChevronDown, faChevronUp } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { KeyboardEvent, useEffect, useId, useRef, useState } from "react";

import {
  StyledOrderDivider,
  StyledOrderDropdown,
  StyledOrderMenu,
  StyledOrderOption,
  StyledOrderTrigger,
} from "./StoryOrderDropdownStyles";

interface IProps {
  // 0-based position of the story in its group
  index: number;
  storyCount: number;
  onMove(toIndex: number): void;
}

// Shows the story's position (1-based) and lets the user move it
export default function StoryOrderDropdown(props: IProps) {
  const { index, onMove, storyCount } = props;
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const lastIndex = storyCount - 1;

  const getOptions = () =>
    Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>(
        "button:not(:disabled)"
      ) ?? []
    );

  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    menuRef.current
      ?.querySelector<HTMLButtonElement>("[aria-current=true]")
      ?.focus();

    const handlePointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const handleMenuKeyDown = (e: KeyboardEvent) => {
    // Keeps the editor from moving / deleting the selected element
    e.stopPropagation();
    if (e.key === "Escape" || e.key === "Tab") {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

    e.preventDefault();
    const options = getOptions();
    const current = options.indexOf(
      document.activeElement as HTMLButtonElement
    );
    const step = e.key === "ArrowDown" ? 1 : -1;
    options[(current + step + options.length) % options.length]?.focus();
  };

  const move = (toIndex: number) => {
    if (toIndex !== index) onMove(toIndex);
    close(true);
  };

  return (
    <StyledOrderDropdown ref={containerRef}>
      <StyledOrderTrigger
        ref={triggerRef}
        type="button"
        title="Story order"
        aria-label={`Story order: position ${index + 1} of ${storyCount}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            e.stopPropagation();
            setOpen(true);
          }
        }}
      >
        {index + 1}
        <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} />
      </StyledOrderTrigger>

      {open && (
        <StyledOrderMenu
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Move story"
          data-testid="story-order-menu"
          onKeyDown={handleMenuKeyDown}
        >
          <StyledOrderOption
            type="button"
            role="menuitem"
            tabIndex={-1}
            disabled={index === 0}
            onClick={() => move(0)}
          >
            Send to first
          </StyledOrderOption>
          <StyledOrderOption
            type="button"
            role="menuitem"
            tabIndex={-1}
            disabled={index === lastIndex}
            onClick={() => move(lastIndex)}
          >
            Send to last
          </StyledOrderOption>
          <StyledOrderDivider role="separator" />
          {Array.from({ length: storyCount }, (_, position) => (
            <StyledOrderOption
              key={position}
              type="button"
              role="menuitem"
              tabIndex={-1}
              aria-label={`Move to position ${position + 1}`}
              aria-current={position === index}
              $current={position === index}
              onClick={() => move(position)}
            >
              {position + 1}
            </StyledOrderOption>
          ))}
        </StyledOrderMenu>
      )}
    </StyledOrderDropdown>
  );
}
