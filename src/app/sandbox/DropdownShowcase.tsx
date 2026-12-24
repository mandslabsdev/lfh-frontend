"use client";

import { useState } from "react";
import { Dropdown, type DropdownOption } from "@/components/common";

const options: DropdownOption[] = [
  { value: "1", label: "Option 1" },
  { value: "2", label: "Option 2" },
  { value: "3", label: "Option 3" },
  { value: "4", label: "Option 4" },
  { value: "5", label: "Option 5 (disabled)", disabled: true },
];

/** Client-side demo: the dropdown is controlled, so it needs local state. */
export function DropdownShowcase() {
  const [single, setSingle] = useState<string[]>([]);
  const [multiple, setMultiple] = useState<string[]>(["2", "4"]);
  const [checks, setChecks] = useState<string[]>(["1", "2"]);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <Example label="Single">
        <Dropdown options={options} value={single} onChange={setSingle} indicator="check" />
      </Example>
      <Example label="Multiple · checkbox">
        <Dropdown options={options} value={multiple} onChange={setMultiple} multiple />
      </Example>
      <Example label="Multiple · check">
        <Dropdown options={options} value={checks} onChange={setChecks} multiple indicator="check" />
      </Example>
      <Example label="Compact">
        <Dropdown options={options} value={single} onChange={setSingle} indicator="check" size="compact" />
      </Example>
      <Example label="Disabled">
        <Dropdown options={options} value={[]} onChange={() => {}} disabled />
      </Example>
    </div>
  );
}

function Example({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium text-zinc-500">{label}</p>
      {children}
    </div>
  );
}
