import { SYMBOL_LINE, SYMBOL_PATH } from "../loupe/brand-paths";

/** The symbol draws itself, like one continuous line. */
export function DrawnSymbol() {
  return (
    <div className="drawn-symbol">
      <svg
        className="drawn-symbol-art"
        viewBox="-46 -134 162 180"
        aria-hidden="true"
      >
        <mask
          id="drawn-symbol-mask"
          maskUnits="userSpaceOnUse"
          x="-46"
          y="-134"
          width="162"
          height="180"
        >
          <path
            d={SYMBOL_LINE}
            pathLength="1"
            fill="none"
            stroke="#fff"
            strokeWidth="26"
          />
        </mask>
        <path
          mask="url(#drawn-symbol-mask)"
          fill="currentColor"
          d={SYMBOL_PATH}
        />
      </svg>
    </div>
  );
}
