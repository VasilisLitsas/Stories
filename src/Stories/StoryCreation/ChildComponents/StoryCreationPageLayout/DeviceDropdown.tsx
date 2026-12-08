import { faChevronDown, faChevronUp } from "@fortawesome/pro-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { KeyboardEvent, useEffect, useId, useRef, useState } from "react";

import { DEVICES } from "../../../../ReusableMaterial/Constants/storyConstants";
import {
  EDevicePlatforms,
  EDeviceTypes,
} from "../../../../ReusableMaterial/Enums/EDeviceTypes";
import { IDevice } from "../../../../ReusableMaterial/Interfaces/IStory";
import {
  StyledDeviceDropdown,
  StyledDeviceMenu,
  StyledDeviceMenuGroup,
  StyledDeviceMenuGroupLabel,
  StyledDeviceMenuOption,
  StyledDeviceRatio,
  StyledTopBarButton,
} from "./StoryCreationPageLayoutStyles";

const DEVICE_GROUPS = Object.values(EDevicePlatforms).map((platform) => ({
  platform,
  devices: Object.values(DEVICES).filter((d) => d.platform === platform),
}));

interface IProps {
  device: IDevice;
  onChange(device: EDeviceTypes): void;
}

export default function DeviceDropdown({ device, onChange }: IProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const getOptions = () =>
    Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>("[role=option]") ??
        []
    );

  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    getOptions()
      .find((option) => option.getAttribute("aria-selected") === "true")
      ?.focus();

    const handlePointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const handleMenuKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" || e.key === "Tab") {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

    e.preventDefault();
    const options = getOptions();
    const index = options.indexOf(document.activeElement as HTMLButtonElement);
    const step = e.key === "ArrowDown" ? 1 : -1;
    options[(index + step + options.length) % options.length]?.focus();
  };

  const select = (type: EDeviceTypes) => {
    if (type !== device.type) onChange(type);
    close(true);
  };

  return (
    <StyledDeviceDropdown ref={containerRef}>
      <StyledTopBarButton
        ref={triggerRef}
        type="button"
        title="Device size"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {device.label}
        <StyledDeviceRatio>{device.ratioLabel}</StyledDeviceRatio>
        <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} />
      </StyledTopBarButton>

      {open && (
        <StyledDeviceMenu
          ref={menuRef}
          id={menuId}
          role="listbox"
          aria-label="Device size"
          onKeyDown={handleMenuKeyDown}
        >
          {DEVICE_GROUPS.map(({ devices, platform }) => (
            <StyledDeviceMenuGroup
              key={platform}
              role="group"
              aria-label={platform}
            >
              <StyledDeviceMenuGroupLabel aria-hidden>
                {platform}
              </StyledDeviceMenuGroupLabel>
              {devices.map((option) => {
                const selected = option.type === device.type;
                return (
                  <StyledDeviceMenuOption
                    key={option.type}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    tabIndex={-1}
                    $selected={selected}
                    onClick={() => select(option.type)}
                  >
                    {option.label}
                    <StyledDeviceRatio>{option.ratioLabel}</StyledDeviceRatio>
                  </StyledDeviceMenuOption>
                );
              })}
            </StyledDeviceMenuGroup>
          ))}
        </StyledDeviceMenu>
      )}
    </StyledDeviceDropdown>
  );
}
