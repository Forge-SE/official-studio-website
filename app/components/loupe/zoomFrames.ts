/** Every frame holds the next one at 46%, pinned to the bottom right corner. */
const NEXT_FRAME_SCALE = 0.46;

/**
 * Rounds a waiting frame's inner corner to the brand radius as seen on screen,
 * then squares it off as the frame grows into a full section.
 */
export function shapeCorner(frame: HTMLElement, ahead: number, scale: number) {
  const amount = Math.min(1, Math.max(0, ahead)) / scale;
  frame.style.borderTopLeftRadius = `calc(var(--radius) * ${amount})`;
}

export function zoomFrames(frames: HTMLElement[], position: number) {
  frames.forEach((frame, index) => {
    const scale = NEXT_FRAME_SCALE ** (index - position);
    const visible = index > position - 1.01 && scale > 0.003;

    frame.style.visibility = visible ? "visible" : "hidden";
    if (visible) {
      frame.style.transform = `scale(${scale})`;
      shapeCorner(frame, index - position, scale);
    }
    frame.style.pointerEvents =
      Math.round(position) === index ? "auto" : "none";
  });
}
