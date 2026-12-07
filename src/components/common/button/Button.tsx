import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "filled" | "outline" | "ghost";
export type ButtonSize = "giant" | "large" | "medium" | "small" | "tiny";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon rendered before the label. */
  leftIcon?: ReactNode;
  /** Icon rendered after the label. */
  rightIcon?: ReactNode;
}

const baseClasses =
  "inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold transition-colors " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 " +
  "disabled:pointer-events-none";

const variantClasses: Record<ButtonVariant, string> = {
  filled:
    "bg-sky-500 text-white hover:bg-sky-400 active:bg-sky-600 " +
    "disabled:bg-zinc-200 disabled:text-zinc-400",
  outline:
    "border border-sky-400 text-sky-500 hover:bg-sky-50 active:bg-sky-100 " +
    "focus-visible:border-indigo-300 disabled:border-zinc-200 disabled:text-zinc-300",
  ghost:
    "text-sky-500 hover:bg-sky-50 active:bg-sky-100 disabled:text-zinc-300",
};

const sizeClasses: Record<ButtonSize, string> = {
  giant: "h-14 px-6 gap-3 rounded-xl text-lg [&_svg]:size-6",
  large: "h-12 px-5 gap-2.5 rounded-xl text-base [&_svg]:size-5",
  medium: "h-10 px-4 gap-2 rounded-lg text-sm [&_svg]:size-4",
  small: "h-8 px-3 gap-1.5 rounded-lg text-xs [&_svg]:size-3.5",
  tiny: "h-6 px-2 gap-1 rounded-md text-[10px] [&_svg]:size-3",
};

/** Square dimensions used when the button only contains an icon. */
const iconOnlyClasses: Record<ButtonSize, string> = {
  giant: "w-14 px-0",
  large: "w-12 px-0",
  medium: "w-10 px-0",
  small: "w-8 px-0",
  tiny: "w-6 px-0",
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
    sizeClasses[size],
    isIconOnly && iconOnlyClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
