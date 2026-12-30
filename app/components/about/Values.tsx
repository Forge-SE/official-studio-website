import type { ReactNode } from "react";

/** Each drawing is made of the symbol's arcs and grows from the bottom right. */
const VALUES: { title: string; tone: string; art: ReactNode }[] = [
  {
    title: "Care deeper",
    tone: "tone-ice",
    art: (
      <g fill="currentColor" stroke="none">
        <path opacity=".2" d="M0 200V24A24 24 0 0 1 24 0H200V200Z" />
        <path opacity=".45" d="M64 200V88A24 24 0 0 1 88 64H200V200Z" />
        <path d="M128 200V152A24 24 0 0 1 152 128H200V200Z" />
      </g>
    ),
  },
  {
    title: "Work freely",
    tone: "tone-blue",
    art: <path d="M18 200V190A82 82 0 0 1 100 108A82 82 0 0 0 182 26V0" />,
  },
  {
    title: "Stay curious",
    tone: "tone-deep",
    art: (
      <>
        <circle cx="136" cy="136" r="96" />
        <circle cx="136" cy="136" r="32" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    title: "Teach openly",
    tone: "tone-spark",
    art: (
      <>
        <path d="M18 200A182 182 0 0 1 200 18" />
        <path d="M82 200A118 118 0 0 1 200 82" />
        <path
          d="M146 200A54 54 0 0 1 200 146V200Z"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
  },
];

export function Values() {
  return (
    <ul className="value-cards">
      {VALUES.map(({ title, tone, art }) => (
        <li key={title} className={tone}>
          <h3>{title}</h3>
          <svg
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="36"
            aria-hidden="true"
          >
            {art}
          </svg>
        </li>
      ))}
    </ul>
  );
}
