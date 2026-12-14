import { ArrowLeft, ArrowRight, ArrowUp } from "iconoir-react";
import type { ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/common";
import { DropdownShowcase } from "./DropdownShowcase";
import { InputShowcase } from "./InputShowcase";
import { ModalShowcase } from "./ModalShowcase";
import { TokensShowcase } from "./TokensShowcase";

const variants: ButtonVariant[] = ["filled", "outline", "ghost"];
const sizes: ButtonSize[] = ["giant", "large", "medium", "small", "tiny"];

/** Labeled block used to group the examples of a single component. */
function Showcase({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="flex flex-col gap-6 rounded-lg border border-dashed border-zinc-300 p-6 dark:border-zinc-700">
        {children}
      </div>
    </section>
  );
}

export default function SandboxPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Shared components</h1>

      <Showcase title="Button">
        {variants.map((variant) => (
          <div key={variant} className="flex flex-col gap-3">
            <p className="text-sm font-medium capitalize text-zinc-500">{variant}</p>
            {[false, true].map((disabled) => (
              <div key={String(disabled)} className="flex flex-wrap items-center gap-4">
                {sizes.map((size) => (
                  <div key={size} className="flex items-center gap-2">
                    <Button
                      variant={variant}
                      size={size}
                      disabled={disabled}
                      leftIcon={<ArrowLeft aria-hidden strokeWidth={2} />}
                      rightIcon={<ArrowRight aria-hidden strokeWidth={2} />}
                    >
                      Button first Test 
                    </Button>
                    <Button
                      variant={variant}
                      size={size}
                      disabled={disabled}
                      leftIcon={false}
                      rightIcon={false}
                    >
                      Button first Test without icons
                    </Button>
                    <Button
                      variant={variant}
                      size={size}
                      disabled={disabled}
                      leftIcon={<ArrowUp aria-hidden strokeWidth={2} />}
                      aria-label="Scroll to top"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </Showcase>

      <Showcase title="Dropdown">
        <DropdownShowcase />
      </Showcase>

      <Showcase title="Input">
        <InputShowcase />
      </Showcase>

      <Showcase title="Modal">
        <ModalShowcase />
      </Showcase>

      <Showcase title="Tokens">
        <TokensShowcase />
      </Showcase>
    </>
  );
}
