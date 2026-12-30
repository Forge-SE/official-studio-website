const TICKS_PER_STOP = 20;

// The scale swells around the needle, like the ring on a lens.
const swell = (distance: number) =>
  distance + Math.tanh(distance / 120) * 46;

/** Draws the lens-style scale that runs under a fixed needle. */
export function drawDial(
  canvas: HTMLCanvasElement,
  labels: HTMLButtonElement[],
  position: number,
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.floor(width * ratio);
  const pixelHeight = Math.floor(height * ratio);

  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  const stopWidth = Math.min(420, Math.max(200, width * 0.3));
  const tickGap = stopWidth / TICKS_PER_STOP;
  const lastTick = (labels.length - 1) * TICKS_PER_STOP;
  const needle = position * TICKS_PER_STOP;
  const from = Math.floor(-width / 2 / tickGap + needle) - 4;
  const to = Math.ceil(width / 2 / tickGap + needle) + 4;

  for (let tick = from; tick <= to; tick++) {
    const distance = tick * tickGap - position * stopWidth;
    const x = width / 2 + swell(distance);
    const nearness = Math.exp(-((distance / 110) ** 2));
    const inRange = tick >= 0 && tick <= lastTick;
    const isStop = inRange && tick % TICKS_PER_STOP === 0;
    const isHalf = tick % 10 === 0;

    const length =
      (isStop ? 16 : isHalf ? 11 : 7) + nearness * (isStop ? 20 : 14);
    const thickness = 1.5 + nearness * 1.8;

    context.fillStyle = tick >= 0 && tick <= needle ? "#FFF0A3" : "#fff";
    context.globalAlpha = (inRange ? 0.45 : 0.22) + nearness * 0.55;
    context.beginPath();
    context.roundRect(x - thickness / 2, 0, thickness, length, [
      0,
      0,
      thickness / 2,
      thickness / 2,
    ]);
    context.fill();
  }

  labels.forEach((label, stop) => {
    const distance = (stop - position) * stopWidth;
    const focus = Math.max(0, 1 - Math.abs(distance) / (stopWidth * 1.25));

    label.style.transform = `translateX(calc(-50% + ${swell(distance)}px))`;
    label.style.opacity = String(0.35 + 0.65 * focus * focus);
    label.style.visibility =
      Math.abs(distance) < width / 2 + 80 ? "visible" : "hidden";
  });
}
