import type { ReactNode } from "react";

export function SkipToContent(): ReactNode {
  return (
    <a
      href="#main-content"
      className="border-ring bg-background text-foreground focus:outline-ring absolute top-4 -left-[9999px] z-[9999] rounded-md border-2 px-4 py-3 font-semibold no-underline focus:left-4 focus:outline-2 focus:outline-offset-2 focus:outline-solid"
    >
      Skip to main content
    </a>
  );
}
