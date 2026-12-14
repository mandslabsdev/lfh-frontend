"use client";

import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import { Button } from "../button/Button";

export type ModalButtonLayout = "horizontal" | "vertical";

export interface ModalAction {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  /** Use "submit" together with `form` to submit a form placed in `children`. */
  type?: "button" | "submit";
  form?: string;
}

export interface ModalProps {
  open: boolean;
  /** Called on Escape, on backdrop click and when an action should close it. */
  onClose: () => void;
  title?: ReactNode;
  message?: ReactNode;
  /** Filled button: left in the horizontal layout, top in the vertical one. */
  primaryAction?: ModalAction;
  /** Outline button: right in the horizontal layout, bottom in the vertical one. */
  secondaryAction?: ModalAction;
  buttonLayout?: ModalButtonLayout;
  /** Extra content between the message and the buttons, such as an `Input`. */
  children?: ReactNode;
  closeOnBackdropClick?: boolean;
  className?: string;
  /** Accessible name when there is no `title`. */
  "aria-label"?: string;
}

/**
 * Shared pop-up built on the native <dialog>: it traps focus, closes on Escape
 * and renders above the page with a backdrop. Controlled through `open`.
 */
export function Modal({
  open,
  onClose,
  title,
  message,
  primaryAction,
  secondaryAction,
  buttonLayout = "horizontal",
  children,
  closeOnBackdropClick = true,
  className = "",
  "aria-label": ariaLabel,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const messageId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    // The panel fills the dialog, so a click on the dialog itself is a backdrop click.
    if (closeOnBackdropClick && event.target === event.currentTarget) onClose();
  };

  const isHorizontal = buttonLayout === "horizontal";
  const actionWidth = isHorizontal ? "flex-1" : "w-full";
  const actions = [
    primaryAction && { action: primaryAction, variant: "filled" as const },
    secondaryAction && { action: secondaryAction, variant: "outline" as const },
  ].filter(Boolean) as { action: ModalAction; variant: "filled" | "outline" }[];

  return (
    <dialog
      ref={dialogRef}
      aria-label={title ? undefined : ariaLabel}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={message ? messageId : undefined}
      onCancel={(event) => {
        // Keep the dialog in sync with `open`: the parent decides when it closes.
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className={
        "m-auto w-[350px] max-w-[calc(100%-2rem)] overflow-hidden rounded-xl border-[1.5px] border-grey-100 bg-grey-50 p-0 " +
        `backdrop:bg-black/40 ${className}`
      }
    >
      <div className="flex flex-col gap-6 p-6">
        {(title || message) && (
          <div className="flex flex-col gap-1 text-center">
            {title && (
              <h2 id={titleId} className="text-base leading-6 font-semibold text-black">
                {title}
              </h2>
            )}
            {message && (
              <p id={messageId} className="text-sm leading-5 text-grey-600">
                {message}
              </p>
            )}
          </div>
        )}

        {children}

        {actions.length > 0 && (
          <div className={isHorizontal ? "flex gap-4" : "flex flex-col gap-4"}>
            {actions.map(({ action, variant }) => (
              <Button
                key={variant}
                variant={variant}
                size="large"
                type={action.type ?? "button"}
                form={action.form}
                disabled={action.disabled}
                onClick={action.onClick}
                className={actionWidth}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
