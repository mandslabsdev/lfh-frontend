import { Search, Star } from "iconoir-react";
import { Input, type InputSize, type InputStatus, type InputVariant } from "@/components/common";

const sizes: InputSize[] = ["large", "medium"];
const variants: InputVariant[] = ["filled", "outline"];
const statuses: InputStatus[] = ["success", "info", "warning", "error"];

const statusText: Record<InputStatus, string> = {
  success: "Success Text",
  info: "Info Text",
  warning: "Warning Text",
  error: "Error Text",
};

/** Static grid with every size, style and state. Hover and focus are live. */
export function InputShowcase() {
  return (
    <div className="flex flex-col gap-6">
      <Input
        size="compact"
        variant="outline"
        placeholder="Compact"
        aria-label="Compact"
        leftIcon={<Search aria-hidden />}
        containerClassName="max-w-60"
      />
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {sizes.map((size) =>
          variants.map((variant) => (
            <div key={`${size}-${variant}`} className="flex flex-col gap-6">
              <p className="text-sm font-medium capitalize text-zinc-500">
                {size} · {variant}
              </p>
              <Input
                size={size}
                variant={variant}
                label="Label"
                placeholder="Placeholder"
                helperText="Helper Text"
                leftIcon={<Star aria-hidden />}
              />
              <Input
                size={size}
                variant={variant}
                label="Label"
                defaultValue="Filled value"
                helperText="Helper Text"
                leftIcon={<Star aria-hidden />}
              />
              <Input
                size={size}
                variant={variant}
                label="Label"
                placeholder="Placeholder"
                helperText="Helper Text"
                leftIcon={<Star aria-hidden />}
                disabled
              />
              {statuses.map((status) => (
                <Input
                  key={status}
                  size={size}
                  variant={variant}
                  status={status}
                  label="Label"
                  defaultValue="Placeholder"
                  helperText={statusText[status]}
                  leftIcon={<Star aria-hidden />}
                />
              ))}
              <Input size={size} variant={variant} label="No icons" placeholder="Placeholder" />
            </div>
          )),
        )}
      </div>
    </div>
  );
}
