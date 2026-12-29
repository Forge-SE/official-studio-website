import type { ReactNode } from "react";

type LoupeColor = "blue" | "ice" | "deep" | "spark";

/** Rounded frames, each holding the next in its bottom right corner. */
export function NestedFrames({ colors }: { colors: LoupeColor[] }) {
  const frames = colors.reduceRight<ReactNode>(
    (inner, color) => (
      <i style={{ background: `var(--${color})` }}>{inner}</i>
    ),
    null,
  );

  return (
    <div className="nested-frames" aria-hidden="true">
      {frames}
    </div>
  );
}
