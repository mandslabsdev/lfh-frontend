import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Modal } from "./Modal";

const baseProps = {
  title: "Delete item",
  message: "This cannot be undone.",
};

describe("Modal", () => {
  it("stays closed while open is false", () => {
    render(<Modal open={false} onClose={() => {}} {...baseProps} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens with its title as name and its message as description", () => {
    render(<Modal open onClose={() => {}} {...baseProps} />);

    const dialog = screen.getByRole("dialog", { name: "Delete item" });
    expect(dialog).toHaveAccessibleDescription("This cannot be undone.");
  });

  it("uses aria-label as name when there is no title", () => {
    render(<Modal open onClose={() => {}} aria-label="Coupon" />);

    expect(screen.getByRole("dialog", { name: "Coupon" })).toBeInTheDocument();
  });

  it("closes when open changes back to false", () => {
    const { rerender } = render(<Modal open onClose={() => {}} {...baseProps} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    rerender(<Modal open={false} onClose={() => {}} {...baseProps} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("runs the primary and secondary actions", async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(
      <Modal
        open
        onClose={() => {}}
        {...baseProps}
        primaryAction={{ label: "Delete", onClick: onConfirm }}
        secondaryAction={{ label: "Cancel", onClick: onCancel }}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("renders only the actions it receives", () => {
    render(<Modal open onClose={() => {}} {...baseProps} primaryAction={{ label: "OK" }} />);

    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("renders extra content between the message and the actions", () => {
    render(
      <Modal open onClose={() => {}} {...baseProps} primaryAction={{ label: "Apply" }}>
        <input aria-label="Coupon code" />
      </Modal>,
    );

    const input = screen.getByRole("textbox", { name: "Coupon code" });
    const message = screen.getByText("This cannot be undone.");
    const action = screen.getByRole("button", { name: "Apply" });
    expect(message.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(input.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("calls onClose on Escape and keeps itself open until the parent closes it", () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} {...baseProps} />);

    const dialog = screen.getByRole("dialog");
    const cancel = new Event("cancel", { cancelable: true });
    fireEvent(dialog, cancel);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(cancel.defaultPrevented).toBe(true);
    expect(dialog).toHaveAttribute("open");
  });

  it("calls onClose on a backdrop click but not on a click inside", async () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} {...baseProps} />);

    await userEvent.click(screen.getByText("This cannot be undone."));
    expect(onClose).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ignores backdrop clicks when closeOnBackdropClick is false", async () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} {...baseProps} closeOnBackdropClick={false} />);

    await userEvent.click(screen.getByRole("dialog"));

    expect(onClose).not.toHaveBeenCalled();
  });

  it("stacks the actions in the vertical layout", () => {
    render(
      <Modal
        open
        onClose={() => {}}
        {...baseProps}
        buttonLayout="vertical"
        primaryAction={{ label: "Yes" }}
        secondaryAction={{ label: "No" }}
      />,
    );

    expect(screen.getByRole("button", { name: "Yes" }).parentElement).toHaveClass("flex-col");
  });
});
