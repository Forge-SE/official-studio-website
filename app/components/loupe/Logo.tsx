import {
  LOUPE_PATH,
  LOUPE_STUDIOS_PATH,
  SYMBOL_PATH,
} from "./brand-paths";

export function LoupeSymbol({ height = 30, color = "currentColor" }) {
  return (
    <svg
      viewBox="-40 -128 150 168"
      width={(height * 150) / 168}
      height={height}
      style={{ flex: "none" }}
      aria-hidden="true"
    >
      <path fill={color} d={SYMBOL_PATH} />
    </svg>
  );
}

type LoupeLogoProps = {
  height: number;
  full?: boolean;
  symbolColor?: string;
  textColor?: string;
};

export function LoupeLogo({
  height,
  full = false,
  symbolColor = "#fff",
  textColor = "#fff",
}: LoupeLogoProps) {
  const width = full ? 8033 : 3569;

  return (
    <svg
      viewBox={`0 -84 ${width} 984`}
      width={(height * width) / 984}
      height={height}
      style={{ flex: "none" }}
      aria-hidden="true"
    >
      <path
        transform="translate(206.67 577.33) scale(5.16667)"
        fill={symbolColor}
        d={SYMBOL_PATH}
      />
      <path
        transform="translate(985 0)"
        fill={textColor}
        d={full ? LOUPE_STUDIOS_PATH : LOUPE_PATH}
      />
    </svg>
  );
}

export function LoupeWordmark() {
  return (
    <svg viewBox="0 0 2584 900" aria-hidden="true">
      <path fill="#1447FF" d={LOUPE_PATH} />
    </svg>
  );
}

const PATTERN_ROWS = [
  { y: 100, x: -100 },
  { y: 250, x: -25 },
  { y: 400, x: -100 },
];

export function SymbolPattern() {
  return (
    <svg
      className="symbol-pattern"
      viewBox="0 0 450 450"
      preserveAspectRatio="xMidYMid slice"
      fill="currentColor"
      aria-hidden="true"
    >
      {PATTERN_ROWS.flatMap(({ x, y }) =>
        [0, 1, 2, 3, 4].map((column) => (
          <path
            key={`${y}-${column}`}
            transform={`translate(${x + column * 150} ${y}) scale(.62)`}
            d={SYMBOL_PATH}
          />
        )),
      )}
    </svg>
  );
}
