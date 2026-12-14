import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ArrowUp } from "iconoir-react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders its label and defaults to type=button", () => {
    render(<Button>Add to cart</Button>);

    const button = screen.getByRole("button", { name: "Add to cart" });
    expect(button).toHaveAttribute("type", "button");
  });

  it("keeps an explicit type", () => {
    render(<Button type="submit">Send</Button>);

    expect(screen.getByRole("button", { name: "Send" })).toHaveAttribute("type", "submit");
  });

  it("calls onClick when pressed", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Pay</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Pay" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Pay
      </Button>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Pay" }));

    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Pay" })).toBeDisabled();
  });

  it("renders an icon-only button named by aria-label", () => {
    render(<Button leftIcon={<ArrowUp aria-hidden />} aria-label="Scroll to top" />);

    const button = screen.getByRole("button", { name: "Scroll to top" });
    expect(button.querySelector("svg")).toBeInTheDocument();
    expect(button).toHaveTextContent("");
  });

  it("renders icons on both sides of the label", () => {
    render(
      <Button leftIcon={<span data-testid="left" />} rightIcon={<span data-testid="right" />}>
        Next
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Next" });
    expect(button.firstElementChild).toBe(screen.getByTestId("left"));
    expect(button.lastElementChild).toBe(screen.getByTestId("right"));
  });
});
