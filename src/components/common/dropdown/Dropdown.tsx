"use client";

import { useEffect, useId, useRef, useState } from "react";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/** How a selected option is marked in the list. */
export type DropdownIndicator = "checkbox" | "check";

export interface DropdownProps {
  options: DropdownOption[];
  /** Selected values. Holds at most one value when `multiple` is false. */
  value: string[];
  onChange: (value: string[]) => void;
  multiple?: boolean;
  indicator?: DropdownIndicator;
  placeholder?: string;
  /** Trigger text when several options are selected. */
  formatSelected?: (count: number) => string;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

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
        className={
          "flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border bg-white px-3 text-sm transition-colors " +
          "hover:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200 " +
          "disabled:pointer-events-none disabled:border-zinc-200 disabled:bg-zinc-50 disabled:text-zinc-300 " +
          (isOpen ? "border-sky-400 ring-2 ring-indigo-200" : "border-zinc-200")
        }
      >
        <span className="truncate">{triggerLabel}</span>
        <ChevronIcon className={`size-4 shrink-0 text-zinc-400 transition-transform ${isOpen ? "rotate-180 text-sky-500" : ""}`} />
      </button>

      {isOpen && (
        <div
          id={listId}
          role="listbox"
          aria-multiselectable={multiple}
          className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg bg-white py-1 shadow-lg ring-1 ring-zinc-100"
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
                  "flex h-10 w-full cursor-pointer items-center justify-between gap-2 px-3 text-left text-sm transition-colors " +
                  "hover:bg-sky-50 focus-visible:bg-sky-50 focus-visible:outline-none " +
                  "disabled:pointer-events-none disabled:text-zinc-300"
                }
              >
                <span className="truncate">{option.label}</span>
                {indicator === "checkbox" ? (
                  <Checkbox checked={isSelected} disabled={option.disabled} />
                ) : (
                  isSelected && <CheckIcon className="size-4 text-sky-500" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Checkbox({ checked, disabled }: { checked: boolean; disabled?: boolean }) {
  const stateClasses = disabled
    ? "border-zinc-300"
    : checked
      ? "border-sky-500 bg-sky-500 text-white"
      : "border-sky-400";

  return (
    <span aria-hidden="true" className={`flex size-4 shrink-0 items-center justify-center rounded border ${stateClasses}`}>
      {checked && <CheckIcon className="size-3" />}
    </span>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className={className}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true" className={className}>
      <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
