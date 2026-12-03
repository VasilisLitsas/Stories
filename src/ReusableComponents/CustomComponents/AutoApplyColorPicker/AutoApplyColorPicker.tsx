import { ColorPicker } from "@xm-package-katana-ui/inputs";
import {
  ComponentProps,
  KeyboardEvent,
  MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";

type IProps = Omit<ComponentProps<typeof ColorPicker>, "onChange" | "open"> & {
  onChange(color: string): void;
};

// Class names used by the rules in main.css
const WRAPPER_CLASS_NAME = "auto-apply-color-picker";
const POPUP_CLASS_NAME = "auto-apply-color-picker-popup";

/**
 * ColorPicker that applies the color while the user picks it (no Apply button),
 * closes when clicking anywhere outside it (no Cancel button) and is opened by
 * clicking the color swatch (the caret is hidden).
 */
export default function AutoApplyColorPicker(props: IProps) {
  const { onChange, flatColorPickerSettings, popupSettings, disabled, ...rest } =
    props;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    // Capture phase so elements that stop propagation (e.g. the canvas) still close it
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Element;
      if (
        !wrapperRef.current?.contains(target) &&
        !target.closest?.(`.${POPUP_CLASS_NAME}`)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    return () =>
      document.removeEventListener("pointerdown", handlePointerDown, true);
  }, [open]);

  // React events bubble through the popup portal, so only toggle for DOM clicks on the input
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const input = (e.target as Element).closest(".k-colorpicker");
    if (disabled || !input || !wrapperRef.current?.contains(input)) return;
    setOpen((prev) => !prev);
  };

  // Capture phase because Kendo stops propagation of the keys it handles
  const handleKeyDownCapture = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      wrapperRef.current?.querySelector<HTMLElement>(".k-colorpicker")?.focus();
    } else if (
      e.key === "Enter" &&
      !disabled &&
      (e.target as Element).classList.contains("k-colorpicker")
    ) {
      setOpen((prev) => !prev);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={WRAPPER_CLASS_NAME}
      onClick={handleClick}
      onKeyDownCapture={handleKeyDownCapture}
    >
      <ColorPicker
        {...rest}
        disabled={disabled}
        open={open}
        // Fired by the palette-only/gradient-only `view` modes
        onChange={(e) => {
          if (e.value) onChange(e.value);
        }}
        flatColorPickerSettings={{
          showClearButton: false,
          ...flatColorPickerSettings,
          onPreviewChange: (e) => {
            if (e.value) onChange(e.value);
          },
        }}
        popupSettings={{
          // The theme sets the popup transition to 0s, so Kendo never gets transitionend and can't close it
          animate: false,
          ...popupSettings,
          className: [popupSettings?.className, POPUP_CLASS_NAME]
            .filter(Boolean)
            .join(" "),
        }}
      />
    </div>
  );
}
