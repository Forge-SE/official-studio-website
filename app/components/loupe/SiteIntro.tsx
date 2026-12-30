import { SYMBOL_LINE, SYMBOL_LOOP, SYMBOL_PATH } from "./brand-paths";

// Runs before the first paint, so repeat page loads never flash the intro.
const PLAY_ONCE = `try {
  if (sessionStorage.loupeIntro) document.documentElement.dataset.intro = "seen";
  sessionStorage.loupeIntro = "1";
} catch {}`;

/**
 * Plays once per visit: the symbol draws itself, then the view zooms through its
 * lower loop into the page behind. All timing is in loupe.css, so the intro
 * always clears, even if scripts fail.
 */
export function SiteIntro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PLAY_ONCE }} />
      <div className="site-intro" aria-hidden="true">
        <svg viewBox="-225 -304 520 520">
          <mask
            id="site-intro-mask"
            maskUnits="userSpaceOnUse"
            x="-46"
            y="-134"
            width="162"
            height="180"
          >
            <path
              className="intro-line"
              d={SYMBOL_LINE}
              pathLength="1"
              fill="none"
              stroke="#fff"
              strokeWidth="26"
            />
          </mask>
          <g className="intro-zoom">
            {/* The backdrop has a hole where the loop is. */}
            <path
              className="intro-backdrop"
              fillRule="evenodd"
              d={`M-4000 -4000H4000V4000H-4000Z${SYMBOL_LOOP}`}
            />
            <path className="intro-lid" d={SYMBOL_LOOP} />
            <g className="intro-drawing" mask="url(#site-intro-mask)">
              <path d={SYMBOL_PATH} />
            </g>
            <path className="intro-symbol" d={SYMBOL_PATH} />
          </g>
        </svg>
      </div>
    </>
  );
}
