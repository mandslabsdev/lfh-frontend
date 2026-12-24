import { useId, type ComponentPropsWithRef, type ReactNode } from "react";

/** `compact` is the thin field of the catalog filters. */
export type InputSize = "large" | "medium" | "compact";
export type InputVariant = "filled" | "outline";
export type InputStatus = "success" | "info" | "warning" | "error";

export interface InputProps extends Omit<ComponentPropsWithRef<"input">, "size"> {
  size?: InputSize;
  variant?: InputVariant;
  /** Validation state. Overrides the hover and focus colors while set. */
  status?: InputStatus;
  label?: ReactNode;
  /** Text under the field. Takes the status color when `status` is set. */
  helperText?: ReactNode;
  /** Icon rendered before the text. Use SVGs drawn with `currentColor`. */
  leftIcon?: ReactNode;
  /**
   * Icon or control rendered after the text (e.g. show password, clear).
   * Not a dropdown chevron: use `Dropdown` for selection.
   */
  rightIcon?: ReactNode;
  /** Classes for the outer wrapper (label + field + helper text). */
  containerClassName?: string;
}

const fieldBaseClasses =
  "flex w-full items-center transition-colors [&_svg]:shrink-0";

const fieldSizeClasses: Record<InputSize, string> = {
  large: "h-12 gap-3 border-[1.5px] px-[10.5px] [&_svg]:size-6",
  medium: "h-10 gap-3 border-[1.5px] px-[10.5px] [&_svg]:size-6",
  compact: "h-[25px] gap-2.5 border-[0.6px] px-2 [&_svg]:size-3",
};

const textSizeClasses: Record<InputSize, string> = {
  large: "text-b1",
  medium: "text-b3",
  compact: "text-c1",
};

/** Default, hover and focus colors when there is no status. */
const interactiveClasses: Record<InputVariant, string> = {
  filled:
    "border-cool-grey-200 bg-cool-grey-50 text-grey-400 " +
    "hover:not-focus-within:border-cool-grey-400 hover:not-focus-within:bg-cool-grey-100 " +
    "focus-within:border-primary-500 focus-within:bg-primary-50 focus-within:text-primary-500",
  outline:
    "border-cool-grey-200 bg-white text-grey-400 " +
    "hover:not-focus-within:border-cool-grey-400 " +
    "focus-within:border-primary-500 focus-within:text-primary-500",
};

/** The compact field has a darker border and icon at rest. */
const compactInteractiveClasses =
  "border-grey-400 bg-white text-grey-600 hover:not-focus-within:border-grey-600 " +
  "focus-within:border-primary-500 focus-within:text-primary-500";

const disabledClasses: Record<InputVariant, string> = {
  filled: "border-cool-grey-200 bg-cool-grey-50 text-white",
  outline: "border-cool-grey-200 bg-white text-white",
};

/** Border and icon color per status. */
const statusClasses: Record<InputStatus, string> = {
  success: "border-purple-500 text-purple-900",
  info: "border-dark-blue-900 text-primary-900",
  warning: "border-primary-400 text-primary-400",
  error: "border-pink-800 text-pink-900",
};

/** Background per status; only the filled variant has one. */
const statusBackgroundClasses: Record<InputStatus, string> = {
  success: "bg-purple-50",
  info: "bg-primary-50",
  warning: "bg-primary-50",
  error: "bg-pink-50",
};

const helperStatusClasses: Record<InputStatus, string> = {
  success: "text-purple-900",
  info: "text-primary-900",
  warning: "text-primary-400",
  error: "text-pink-900",
};

/**
 * Shared text input with optional label, icons and helper text.
 * Hover, focus and disabled styles come from CSS; `status` marks validation.
 */
export function Input({
  size = "large",
  variant = "filled",
  status,
  label,
  helperText,
  leftIcon,
  rightIcon,
  containerClassName = "",
  className = "",
  id,
  disabled,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;

  const fieldStateClasses = disabled
    ? disabledClasses[variant]
    : status
      ? [statusClasses[status], variant === "filled" ? statusBackgroundClasses[status] : "bg-white"].join(" ")
      : size === "compact"
        ? compactInteractiveClasses
        : interactiveClasses[variant];

  const helperStateClasses = disabled
    ? "text-grey-300"
    : status
      ? helperStatusClasses[status]
      : "text-grey-600 group-focus-within:text-primary-500";

  const describedBy = [helperText ? helperId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`group flex w-full flex-col gap-2 ${containerClassName}`}>
      {label && (
        <label htmlFor={inputId} className="font-label text-b2 tracking-normal text-black">
          {label}
        </label>
      )}

      <div className={[fieldBaseClasses, fieldSizeClasses[size], fieldStateClasses].join(" ")}>
        {leftIcon}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={status === "error" || undefined}
          aria-describedby={describedBy}
          className={
            "min-w-0 flex-1 bg-transparent text-black outline-none placeholder:text-grey-600 " +
            "disabled:cursor-not-allowed disabled:text-grey-300 disabled:placeholder:text-grey-300 " +
            `${textSizeClasses[size]} ${className}`
          }
          {...props}
        />
        {rightIcon}
      </div>

      {helperText && (
        <p id={helperId} className={`text-b3 ${helperStateClasses}`}>
          {helperText}
        </p>
      )}
    </div>
  );
}
