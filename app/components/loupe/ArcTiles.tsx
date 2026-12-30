"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const TILE = 200;

type ArcTilesProps = {
  rows: number;
  /** Starting angle of each tile, column by column. */
  angles: number[];
};

/** The arc pattern keeps rearranging itself while it is on screen. */
export function ArcTiles({ rows, angles }: ArcTilesProps) {
  const [turns, setTurns] = useState(angles);
  const svg = useRef<SVGSVGElement>(null);
  const columns = angles.length / rows;

  const turn = (index: number) =>
    setTurns((all) => all.map((angle, i) => (i === index ? angle + 90 : angle)));

  useEffect(() => {
    if (!svg.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) {
        timer = setInterval(
          () => turn(Math.floor(Math.random() * angles.length)),
          2600,
        );
      }
    });

    observer.observe(svg.current);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [angles.length]);

  return (
    <svg
      ref={svg}
      className="arc-tiles"
      viewBox={`0 0 ${columns * TILE} ${rows * TILE}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="44"
      aria-hidden="true"
    >
      {turns.map((angle, index) => (
        <g
          key={index}
          transform={`translate(${Math.floor(index / rows) * TILE} ${(index % rows) * TILE})`}
        >
          <g
            className="arc-tile"
            style={{ "--turn": `${angle}deg` } as CSSProperties}
            onPointerEnter={() => turn(index)}
          >
            <rect width={TILE} height={TILE} fill="transparent" stroke="none" />
            <path d="M0 200A200 200 0 0 1 200 0" />
            <path d="M80 200A120 120 0 0 1 200 80" />
          </g>
        </g>
      ))}
    </svg>
  );
}
