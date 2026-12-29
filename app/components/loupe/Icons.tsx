import type { ReactNode } from "react";

export function Arrow() {
  return (
    <svg
      className="arrow"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="6.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 10L36 36M36 14V36H14" />
    </svg>
  );
}

const shapes = {
  phone: (
    <>
      <rect x="13" y="5" width="22" height="38" rx="7" />
      <path d="M22 36H26" />
    </>
  ),
  logic: (
    <path d="M8 38V16A8 8 0 0 1 16 8H38M20 38V26A6 6 0 0 1 26 20H38M32 38V34A2 2 0 0 1 34 32H38" />
  ),
  data: (
    <>
      <ellipse cx="24" cy="12" rx="15" ry="6" />
      <path d="M9 12V36C9 39.5 16 42 24 42S39 39.5 39 36V12M9 24C9 27.5 16 30 24 30S39 27.5 39 24" />
    </>
  ),
  link: (
    <path d="M20 28L28 20M22 14L26 10A8.5 8.5 0 0 1 38 22L34 26M26 34L22 38A8.5 8.5 0 0 1 10 26L14 22" />
  ),
  check: <path d="M9 25L19 35L39 13" />,
  plus: <path d="M24 9V39M9 24H39" />,
  person: (
    <>
      <circle cx="24" cy="16" r="8" />
      <path d="M8 40A16 14 0 0 1 40 40" />
    </>
  ),
  speech: <path d="M9 38V17A8 8 0 0 1 17 9H31A8 8 0 0 1 31 31H17Z" />,
  book: (
    <path d="M24 13C18 8 11 8 6 10V37C11 35 18 35 24 40C30 35 37 35 42 37V10C37 8 30 8 24 13ZM24 13V40" />
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof shapes;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}

const QUARTER_RING = "M0 -98 A98 98 0 0 1 98 0 L66 0 A66 66 0 0 0 0 -66 Z";

/** The four-part lens ring. A parent's data-active decides how it sits. */
export function LensRing() {
  return (
    <svg viewBox="-110 -110 220 220" aria-hidden="true">
      {[0, 1, 2, 3].map((quarter) => (
        <g key={quarter} transform={`rotate(${45 + quarter * 90})`}>
          <path className={`ring-${quarter}`} d={QUARTER_RING} />
        </g>
      ))}
    </svg>
  );
}
