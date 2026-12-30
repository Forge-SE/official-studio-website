"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const RESTING_SPLIT = 60;
const INTRO_MS = 1900;

const words = (
  <>
    We design it
    <br />
    and we build it.
  </>
);

/** Design on one side, build on the other. */
export function DesignBuildHeadline() {
  const [split, setSplit] = useState(RESTING_SPLIT);
  const touched = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now();
    let frame = requestAnimationFrame(function intro(time) {
      if (touched.current) return;
      const progress = Math.min(1, Math.max(0, (time - start) / INTRO_MS));
      setSplit(RESTING_SPLIT * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(intro);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="design-build"
      style={{ "--split": `${split}%` } as CSSProperties}
    >
      <h1 className="design-side" aria-hidden="true">
        {words}
      </h1>
      <h1 className="build-side">{words}</h1>
      <input
        type="range"
        min="0"
        max="100"
        step="any"
        value={split}
        aria-label="Slide from design to build"
        aria-valuetext={`${Math.round(split)}% build`}
        onChange={(event) => {
          touched.current = true;
          setSplit(Number(event.target.value));
        }}
      />
      <i />
    </div>
  );
}
