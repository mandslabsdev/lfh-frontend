"use client";

import { Check, NavArrowDown } from "iconoir-react";
import { useEffect, useId, useRef, useState } from "react";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/** How a selected option is marked in the list. */
export type DropdownIndicator = "checkbox" | "check";

/** `compact` is the thin control used to sort the catalog. */
export type DropdownSize = "large" | "compact";

export interface DropdownProps {
  options: DropdownOption[];
  /** Selected values. Holds at most one value when `multiple` is false. */
  value: string[];
  onChange: (value: string[]) => void;
  multiple?: boolean;
  indicator?: DropdownIndicator;
  size?: DropdownSize;
  placeholder?: string;
  /** Trigger text when several options are selected. */
  formatSelected?: (count: number) => string;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

const triggerSizeClasses: Record<DropdownSize, string> = {
  large: "h-12 border-[1.5px] px-[10.5px] text-b1 text-black",
  compact: "h-6 border-[0.6px] px-2 text-c1 text-grey-600",
};

const triggerBorderClasses: Record<DropdownSize, string> = {
  large: "border-cool-grey-200",
  compact: "border-grey-400",
};

/** Figma only draws the large menu; the compact one keeps its proportions. */
const menuSizeClasses: Record<DropdownSize, string> = {
  large: "mt-4 gap-2 py-2",
  compact: "mt-1 py-1",
};

const optionSizeClasses: Record<DropdownSize, string> = {
  large: "h-12 pr-4 pl-3 text-b1",
  compact: "h-8 px-2 text-c1",
};

const markSizeClasses: Record<DropdownSize, string> = {
  large: "size-6",
  compact: "size-4",
};

const defaultFormatSelected = (count: number) =>
  `Selected: ${count} option${count === 1 ? "" : "s"}`;

/**
 * Shared dropdown for single or multiple selection.
 * Closes on outside click or Escape; single selection also closes on pick.
 */
export function Dropdown({
  options,
  value,
  onChange,
  multiple = false,
  indicator = "checkbox",
  size = "large",
  placeholder = "Select",
  formatSelected = defaultFormatSelected,
  disabled = false,
  className = "",
  "aria-label": ariaLabel,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleOption = (optionValue: string) => {
    if (!multiple) {
      onChange([optionValue]);
      setIsOpen(false);
      return;
    }
    onChange(
      value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue],
    );
  };

  const triggerLabel = getTriggerLabel();

  function getTriggerLabel() {
    if (value.length === 0) return placeholder;
    if (!multiple || value.length === 1) {
      return options.find((option) => option.value === value[0])?.label ?? placeholder;
    }
    return formatSelected(value.length);
  }

  return (
    <div ref={rootRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
        className={[
          "flex w-full cursor-pointer items-center justify-between gap-3 bg-white transition-colors",
          "hover:border-primary-500 focus-visible:border-primary-500 focus-visible:ring-3 focus-visible:ring-focus focus-visible:outline-none",
          "disabled:pointer-events-none disabled:border-cool-grey-200 disabled:text-grey-300",
          triggerSizeClasses[size],
          isOpen ? "border-primary-500 ring-3 ring-focus" : triggerBorderClasses[size],
        ].join(" ")}
      >
        <span className="truncate">{triggerLabel}</span>
        <NavArrowDown
          aria-hidden
          className={`size-6 shrink-0 transition-transform ${
            disabled ? "text-white" : isOpen ? "rotate-180 text-primary-900" : "text-grey-400"
          }`}
        />
      </button>

      {isOpen && (
        <div
          id={listId}
          role="listbox"
          aria-multiselectable={multiple}
          className={`absolute z-10 flex w-full flex-col border-[0.6px] border-grey-400 bg-white ${menuSizeClasses[size]}`}
        >
          {options.map((option) => {
            const isSelected = value.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={option.disabled}
                onClick={() => toggleOption(option.value)}
                className={
                  "flex w-full cursor-pointer items-center justify-between gap-3 text-left text-black transition-colors " +
                  "hover:bg-primary-50 focus-visible:bg-primary-50 focus-visible:outline-none " +
                  `disabled:pointer-events-none disabled:text-grey-300 ${optionSizeClasses[size]}`
                }
              >
                <span className="truncate">{option.label}</span>
                {indicator === "checkbox" ? (
                  <Checkbox checked={isSelected} disabled={option.disabled} size={size} />
                ) : (
                  isSelected && <Check aria-hidden className={`shrink-0 text-primary-500 ${markSizeClasses[size]}`} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Checkbox({ checked, disabled, size }: { checked: boolean; disabled?: boolean; size: DropdownSize }) {
  const stateClasses = disabled
    ? "border-[1.5px] border-grey-300 text-grey-300"
    : checked
      ? "bg-primary-500 text-white"
      : "border-[1.5px] border-primary-500";

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center p-0.5 ${markSizeClasses[size]} ${stateClasses}`}
    >
      {checked && <Check aria-hidden className="size-full" />}
    </span>
  );
}
