// Class names are written out in full so Tailwind can find them.
const textStyles = [
  { className: "text-h1", name: "H1", spec: "48 / 58 · 600" },
  { className: "text-h2", name: "H2", spec: "40 / 48 · 600" },
  { className: "text-h3", name: "H3", spec: "32 / 38 · 600" },
  { className: "text-h4", name: "H4", spec: "28 / 34 · 600" },
  { className: "text-h5", name: "H5", spec: "24 / 28 · 600" },
  { className: "text-s1", name: "S1 Subtitle", spec: "18 / 28 · 600" },
  { className: "text-s2", name: "S2 Subtitle", spec: "16 / 24 · 700" },
  { className: "text-b1", name: "B1 Body", spec: "16 / 24 · 400" },
  { className: "text-b2", name: "B2 Body", spec: "16 / 24 · 500" },
  { className: "text-b3", name: "B3 Body", spec: "14 / 20 · 400" },
  { className: "text-b4", name: "B4 Body", spec: "14 / 20 · 500" },
  { className: "text-c1", name: "C1 Caption", spec: "12 / 16 · 400" },
  { className: "text-c2", name: "C2 Caption", spec: "12 / 16 · 500" },
  { className: "text-c3", name: "C3 Caption", spec: "10 / 14 · 500" },
  { className: "text-c4", name: "C4 Discount", spec: "10 / 15 · 400" },
  { className: "text-label", name: "LABEL", spec: "12 / 16 · 500" },
  { className: "text-button-giant", name: "Button Giant", spec: "18 / 24 · 600" },
  { className: "text-button-large", name: "Button Large", spec: "16 / 24 · 600" },
  { className: "text-button-medium", name: "Button Medium", spec: "14 / 16 · 600" },
  { className: "text-button-small", name: "Button Small", spec: "12 / 16 · 600" },
  { className: "text-button-tiny", name: "Button Tiny", spec: "10 / 12 · 600" },
];

const shadows = [
  "shadow-100",
  "shadow-200",
  "shadow-300",
  "shadow-400",
  "shadow-500",
  "shadow-600",
  "shadow-700",
  "shadow-800",
];

const colors = [
  { className: "bg-grey-50", name: "grey-50" },
  { className: "bg-grey-100", name: "grey-100" },
  { className: "bg-grey-200", name: "grey-200" },
  { className: "bg-grey-400", name: "grey-400" },
  { className: "bg-cool-grey-50", name: "cool-grey-50" },
  { className: "bg-cool-grey-100", name: "cool-grey-100" },
  { className: "bg-cool-grey-200", name: "cool-grey-200" },
  { className: "bg-cool-grey-400", name: "cool-grey-400" },
  { className: "bg-badge", name: "badge" },
  { className: "bg-focus", name: "focus" },
  { className: "bg-success-100", name: "success-100" },
  { className: "bg-success-900", name: "success-900" },
  { className: "bg-whatsapp", name: "whatsapp" },
];

/** Typography, reconciled colors and shadow tokens from the Figma text and effect styles. */
export function TokensShowcase() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-c2 text-grey-600">Typography · size / line height (px) · weight</p>
        {textStyles.map(({ className, name, spec }) => (
          <div key={className} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-baseline gap-4">
            <span className={className}>{name}</span>
            <code className="text-c1 text-grey-500">{className}</code>
            <span className="text-c1 text-grey-500">{spec}</span>
          </div>
        ))}
        <p className="font-label text-b2 tracking-normal">Inter version: font-label text-b2 tracking-normal</p>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-c2 text-grey-600">Greys and extra colors</p>
        <div className="flex flex-wrap gap-4">
          {colors.map(({ className, name }) => (
            <div key={name} className="flex flex-col gap-1">
              <div className={`h-12 w-24 border border-grey-100 ${className}`} />
              <code className="text-c1 tracking-normal text-grey-600">{name}</code>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-c2 text-grey-600">Shadows</p>
        <div className="grid grid-cols-2 gap-6 bg-cool-grey-50 p-6 sm:grid-cols-4">
          {shadows.map((shadow) => (
            <div key={shadow} className={`flex h-20 items-center justify-center rounded-xl bg-white text-b4 ${shadow}`}>
              {shadow}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
