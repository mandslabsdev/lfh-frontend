import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Sandbox · La Farmacia Homeopática",
  robots: { index: false, follow: false },
};

/**
 * Development-only playground for trying shared components in isolation.
 * The whole /sandbox segment returns 404 in production builds.
 */
export default function SandboxLayout({ children }: LayoutProps<"/sandbox">) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <p className="text-sm font-medium text-zinc-500">Sandbox (dev only)</p>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-6 py-10">
        {children}
      </main>
    </div>
  );
}
