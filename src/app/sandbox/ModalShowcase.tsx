"use client";

import { useState } from "react";
import { Button, Input, Modal, type ModalButtonLayout } from "@/components/common";

interface Example {
  id: string;
  label: string;
  layout: ModalButtonLayout;
  withInput: boolean;
}

const examples: Example[] = [
  { id: "h-text", label: "Horizontal · text", layout: "horizontal", withInput: false },
  { id: "h-input", label: "Horizontal · text + input", layout: "horizontal", withInput: true },
  { id: "v-text", label: "Vertical · text", layout: "vertical", withInput: false },
  { id: "v-input", label: "Vertical · text + input", layout: "vertical", withInput: true },
];

const message = "Keep your messages short, but make sure they cover everything you need to say.";

/** Client-side demo: each button opens one of the four Figma variants. */
export function ModalShowcase() {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = () => setOpenId(null);

  return (
    <div className="flex flex-wrap gap-4">
      {examples.map((example) => (
        <div key={example.id}>
          <Button variant="outline" onClick={() => setOpenId(example.id)}>
            {example.label}
          </Button>
          <Modal
            open={openId === example.id}
            onClose={close}
            title="Title"
            message={message}
            buttonLayout={example.layout}
            primaryAction={{ label: "Button", onClick: close }}
            secondaryAction={{ label: "Button", onClick: close }}
          >
            {example.withInput && <Input variant="outline" placeholder="Placeholder" aria-label="Sample input" />}
          </Modal>
        </div>
      ))}
    </div>
  );
}
