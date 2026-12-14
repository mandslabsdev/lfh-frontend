import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Dropdown, type DropdownOption, type DropdownProps } from "./Dropdown";

const options: DropdownOption[] = [
  { value: "1", label: "Option 1" },
  { value: "2", label: "Option 2" },
  { value: "3", label: "Option 3", disabled: true },
];

/** The dropdown is controlled, so tests drive it through a stateful parent. */
function Controlled(props: Partial<DropdownProps> & { initial?: string[]; onSpy?: (v: string[]) => void }) {
  const { initial = [], onSpy, ...rest } = props;
  const [value, setValue] = useState<string[]>(initial);
  return (
    <Dropdown
      options={options}
      aria-label="Brand"
      {...rest}
      value={value}
      onChange={(next) => {
        onSpy?.(next);
        setValue(next);
      }}
    />
  );
}

const trigger = () => screen.getByRole("button", { name: "Brand" });

describe("Dropdown", () => {
  it("shows the placeholder and starts closed", () => {
    render(<Controlled placeholder="Select a brand" />);

    expect(trigger()).toHaveTextContent("Select a brand");
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("opens the list on click", async () => {
    render(<Controlled />);

    await userEvent.click(trigger());

    expect(trigger()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("option")).toHaveLength(3);
  });

  it("selects one option and closes in single mode", async () => {
    const onSpy = vi.fn();
    render(<Controlled onSpy={onSpy} />);

    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole("option", { name: "Option 2" }));

    expect(onSpy).toHaveBeenCalledWith(["2"]);
    expect(trigger()).toHaveTextContent("Option 2");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("toggles several options and stays open in multiple mode", async () => {
    render(<Controlled multiple formatSelected={(n) => `${n} selected`} />);

    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole("option", { name: "Option 1" }));
    await userEvent.click(screen.getByRole("option", { name: "Option 2" }));

    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Option 1" })).toHaveAttribute("aria-selected", "true");
    expect(trigger()).toHaveTextContent("2 selected");

    await userEvent.click(screen.getByRole("option", { name: "Option 1" }));

    expect(screen.getByRole("option", { name: "Option 1" })).toHaveAttribute("aria-selected", "false");
    expect(trigger()).toHaveTextContent("Option 2");
  });

  it("shows a check only on the selected option with the check indicator", async () => {
    render(<Controlled initial={["2"]} indicator="check" />);

    await userEvent.click(trigger());

    expect(screen.getByRole("option", { name: "Option 2" }).querySelector("svg")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Option 1" }).querySelector("svg")).not.toBeInTheDocument();
  });

  it("does not select a disabled option", async () => {
    const onSpy = vi.fn();
    render(<Controlled onSpy={onSpy} />);

    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole("option", { name: "Option 3" }));

    expect(onSpy).not.toHaveBeenCalled();
  });

  it("closes with Escape and with a click outside", async () => {
    render(
      <div>
        <Controlled />
        <p>Outside</p>
      </div>,
    );

    await userEvent.click(trigger());
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    await userEvent.click(trigger());
    fireEvent.pointerDown(screen.getByText("Outside"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("cannot be opened when disabled", async () => {
    render(<Controlled disabled />);

    await userEvent.click(trigger());

    expect(trigger()).toBeDisabled();
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});
