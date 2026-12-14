import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Search } from "iconoir-react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./Input";

describe("Input", () => {
  it("links the label to the field", () => {
    render(<Input label="Email" placeholder="you@example.com" />);

    expect(screen.getByLabelText("Email")).toHaveAttribute("placeholder", "you@example.com");
  });

  it("keeps a custom id for the label link", () => {
    render(<Input id="email" label="Email" />);

    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "email");
  });

  it("describes the field with the helper text", () => {
    render(<Input label="Password" helperText="At least 8 characters" />);

    expect(screen.getByLabelText("Password")).toHaveAccessibleDescription("At least 8 characters");
  });

  it("keeps an external aria-describedby next to the helper text", () => {
    render(
      <>
        <p id="hint">Extra hint</p>
        <Input label="Code" helperText="Helper" aria-describedby="hint" />
      </>,
    );

    expect(screen.getByLabelText("Code")).toHaveAccessibleDescription("Helper Extra hint");
  });

  it("marks the field as invalid only with the error status", () => {
    const { rerender } = render(<Input label="Code" status="error" helperText="Invalid code" />);
    expect(screen.getByLabelText("Code")).toBeInvalid();

    rerender(<Input label="Code" status="success" helperText="Valid code" />);
    expect(screen.getByLabelText("Code")).not.toBeInvalid();
  });

  it("calls onChange while typing", async () => {
    const onChange = vi.fn();
    render(<Input label="Name" onChange={onChange} />);

    await userEvent.type(screen.getByLabelText("Name"), "Ana");

    expect(onChange).toHaveBeenCalledTimes(3);
    expect(screen.getByLabelText("Name")).toHaveValue("Ana");
  });

  it("does not accept typing when disabled", async () => {
    render(<Input label="Name" disabled />);

    await userEvent.type(screen.getByLabelText("Name"), "Ana");

    expect(screen.getByLabelText("Name")).toBeDisabled();
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("renders the icons around the field", () => {
    render(
      <Input
        label="Search"
        leftIcon={<Search aria-hidden data-testid="left" />}
        rightIcon={<button type="button">Clear</button>}
      />,
    );

    const field = screen.getByLabelText("Search");
    expect(field.previousElementSibling).toBe(screen.getByTestId("left"));
    expect(field.nextElementSibling).toBe(screen.getByRole("button", { name: "Clear" }));
  });

  it("forwards the ref to the native input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input label="Name" ref={ref} />);

    expect(ref.current).toBe(screen.getByLabelText("Name"));
  });

  it("passes native attributes through", () => {
    render(<Input label="Quantity" type="number" name="qty" min={1} required />);

    const field = screen.getByLabelText("Quantity");
    expect(field).toHaveAttribute("type", "number");
    expect(field).toHaveAttribute("name", "qty");
    expect(field).toBeRequired();
  });
});
