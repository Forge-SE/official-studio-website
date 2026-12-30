import { shapeCorner } from "../loupe/zoomFrames";

/** Size of the next frame while it waits in the corner. Matches loupe.css. */
const PEEK_SCALE = 0.38;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Eases in and out with no jolt at either end. */
export const glide = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/**
 * One frame waits in the corner and grows to fill the stage. Frames after it
 * stay out of sight, and the words being left behind fade as they go.
 */
export function heroZoom(frames: HTMLElement[], position: number) {
  frames.forEach((frame, index) => {
    const ahead = index - position;
    const visible = ahead > -1.01 && ahead < 1.3;

    frame.style.visibility = visible ? "visible" : "hidden";
    frame.style.pointerEvents =
      Math.round(position) === index ? "auto" : "none";
    if (!visible) return;

    const scale = PEEK_SCALE ** ahead;
    frame.style.transform = `scale(${scale})`;
    shapeCorner(frame, ahead, scale);
    frame.style.opacity = String(clamp01((1.3 - ahead) / 0.3));
    frame.style.setProperty("--words", String(clamp01(1 + ahead * 2)));
  });
}
