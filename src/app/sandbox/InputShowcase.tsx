import { Input, type InputSize, type InputStatus, type InputVariant } from "@/components/common";

const sizes: InputSize[] = ["large", "medium"];
const variants: InputVariant[] = ["filled", "outline"];
const statuses: InputStatus[] = ["success", "info", "warning", "error"];

// Sample icons for the sandbox only (Iconoir "star" and "nav-arrow-down").
function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path
        d="M8.587 8.236 11.185 3.004a.9.9 0 0 1 1.63 0l2.598 5.232 5.808.844a.902.902 0 0 1 .503 1.542l-4.202 4.07.992 5.75c.127.738-.652 1.3-1.32.952L12 18.678l-5.195 2.716c-.668.349-1.447-.214-1.32-.953l.992-5.75-4.202-4.07a.902.902 0 0 1 .503-1.54l5.809-.845Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const statusText: Record<InputStatus, string> = {
  success: "Success Text",
  info: "Info Text",
  warning: "Warning Text",
  error: "Error Text",
};

/** Static grid with every size, style and state. Hover and focus are live. */
export function InputShowcase() {
  return (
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
              leftIcon={<StarIcon />}
              rightIcon={<ChevronDownIcon />}
            />
            <Input
              size={size}
              variant={variant}
              label="Label"
              defaultValue="Filled value"
              helperText="Helper Text"
              leftIcon={<StarIcon />}
              rightIcon={<ChevronDownIcon />}
            />
            <Input
              size={size}
              variant={variant}
              label="Label"
              placeholder="Placeholder"
              helperText="Helper Text"
              leftIcon={<StarIcon />}
              rightIcon={<ChevronDownIcon />}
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
                leftIcon={<StarIcon />}
                rightIcon={<ChevronDownIcon />}
              />
            ))}
            <Input size={size} variant={variant} label="No icons" placeholder="Placeholder" />
          </div>
        )),
      )}
    </div>
  );
}
