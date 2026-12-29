"use client";

import { useEffect, useRef } from "react";
import { zoomFrames } from "./zoomFrames";

const COLORS = ["blue", "ice", "deep", "white"];
const MS_PER_FRAME = 2600;

// Two full rounds plus one, so the loop restarts without a visible jump.
const FRAMES = [...COLORS, ...COLORS, COLORS[0]];

export function EndlessZoom() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stage.current) return;
    const frames = [
      ...stage.current.querySelectorAll<HTMLElement>(".zoom-frame"),
    ];

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      zoomFrames(frames, 0);
      return;
    }

    const start = performance.now();
    let frame = requestAnimationFrame(function loop(time) {
      const elapsed = Math.max(0, time - start);
      zoomFrames(frames, (elapsed / MS_PER_FRAME) % COLORS.length);
      frame = requestAnimationFrame(loop);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="zoom-stage" ref={stage} aria-hidden="true">
      {FRAMES.map((color, index) => (
        <div key={index} className={`zoom-frame endless-${color}`}>
          <b>404</b>
        </div>
      ))}
    </div>
  );
}
