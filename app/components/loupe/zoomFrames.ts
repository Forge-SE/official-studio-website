/** Every frame holds the next one at 46%, pinned to the bottom right corner. */
const NEXT_FRAME_SCALE = 0.46;

export function zoomFrames(frames: HTMLElement[], position: number) {
  frames.forEach((frame, index) => {
    const scale = NEXT_FRAME_SCALE ** (index - position);
    const visible = index > position - 1.01 && scale > 0.003;

    frame.style.visibility = visible ? "visible" : "hidden";
    if (visible) frame.style.transform = `scale(${scale})`;
    frame.style.pointerEvents =
      Math.round(position) === index ? "auto" : "none";
  });
}
