import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "filled" | "outline" | "ghost";
/** `compact` is the button of the product cards. */
export type ButtonSize = "giant" | "large" | "medium" | "small" | "compact" | "tiny";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon rendered before the label. */
  leftIcon?: ReactNode;
  /** Icon rendered after the label. */
  rightIcon?: ReactNode;
}

const baseClasses =
  "inline-flex shrink-0 cursor-pointer items-center justify-center transition-colors [&_svg]:shrink-0 " +
  "focus-visible:outline-none focus-visible:ring-3 disabled:pointer-events-none";

const variantClasses: Record<ButtonVariant, string> = {
  filled:
    "bg-primary-900 text-white hover:bg-primary-700 active:bg-primary-500 " +
    "focus-visible:bg-primary-500 focus-visible:ring-primary-200 " +
    "disabled:bg-cool-grey-200 disabled:text-grey-300",
  outline:
    "inset-ring-[1.5px] inset-ring-primary-500 text-primary-900 hover:bg-primary-50 active:bg-primary-100 " +
    "focus-visible:bg-white focus-visible:ring-focus " +
    "disabled:inset-ring-cool-grey-200 disabled:text-grey-300",
  ghost:
    "text-primary-900 hover:bg-primary-50 active:bg-primary-100 " +
    "focus-visible:bg-white focus-visible:ring-focus disabled:text-grey-300",
};

/** Figma sets the small and tiny labels in Inter and the rest in Poppins. */
const sizeClasses: Record<ButtonSize, string> = {
  giant: "h-14 px-6 text-button-giant [&_svg]:size-6",
  large: "h-12 px-5 text-button-large [&_svg]:size-6",
  medium: "h-10 px-4 text-button-medium [&_svg]:size-6",
  small: "h-8 px-3 font-label text-button-small [&_svg]:size-4",
  compact: "h-[27px] px-1.5 text-button-small [&_svg]:size-4",
  tiny: "h-6 px-2 font-label text-button-tiny [&_svg]:size-4",
};

/** Square dimensions used when the button only contains an icon. */
const iconOnlyClasses: Record<ButtonSize, string> = {
  giant: "size-14 [&_svg]:size-6",
  large: "size-12 [&_svg]:size-6",
  medium: "size-10 [&_svg]:size-6",
  small: "size-8 [&_svg]:size-6",
  compact: "size-[27px] [&_svg]:size-4",
  tiny: "size-6 [&_svg]:size-4",
};

/**
 * Shared button. Without children it renders as a square icon-only button;
 * in that case pass an `aria-label` for accessibility.
 */
export function Button({
  variant = "filled",
  size = "medium",
  leftIcon,
  rightIcon,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const isIconOnly = !children;

  const classes = [
    baseClasses,
    variantClasses[variant],
    isIconOnly ? iconOnlyClasses[size] : sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {leftIcon}
      {!isIconOnly && <span className="px-2">{children}</span>}
      {rightIcon}
    </button>
  );
}
