"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "../loupe/ButtonLink";
import { Photo } from "../loupe/Photo";
import { SiteHeader } from "../loupe/SiteHeader";
import { drawDial } from "./drawDial";
import { glide, heroZoom } from "./heroZoom";

const STOPS = ["Loupe", "Our people", "One team", "The unseen parts"];
const LAST = STOPS.length - 1;
const PHOTO_SIZES = "(max-width: 760px) 100vw, 52vw";

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

/** Three zooms through four stops, driven by scrolling. */
export function ZoomOpening() {
  const zoom = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<HTMLElement>(null);

  const scrollRange = (element: HTMLElement) =>
    element.offsetHeight - window.innerHeight;

  useEffect(() => {
    const root = zoom.current;
    const stageElement = stage.current;
    const dial = canvas.current;
    const labelRow = labels.current;
    if (!root || !stageElement || !dial || !labelRow) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames = [...stageElement.querySelectorAll<HTMLElement>(".zoom-frame")];
    const buttons = [...labelRow.querySelectorAll("button")];
    let queued = 0;
    let mounted = true;
    let shown: number | null = null;
    let lastTime = 0;

    const target = () => {
      const progress =
        clamp((window.scrollY - root.offsetTop) / scrollRange(root), 1) * LAST;
      const stop = Math.min(LAST - 1, Math.floor(progress));
      // Rest at each stop, then glide into the next one.
      return stop + glide(clamp((progress - stop - 0.12) / 0.76, 1));
    };

    const draw = (time = performance.now()) => {
      queued = 0;
      if (!mounted) return;

      const above = Math.max(0, root.offsetTop - window.scrollY);
      stageElement.style.height = `calc(100svh - ${above}px)`;

      // Trail the scroll slightly, so wheel steps don't show as jumps.
      const goal = target();
      const elapsed = Math.min(200, Math.max(0, time - lastTime));
      lastTime = time;
      const position: number =
        shown === null || Math.abs(goal - shown) < 0.0005
          ? goal
          : shown + (goal - shown) * (1 - Math.exp(-elapsed / 110));
      shown = position;

      heroZoom(frames, position);
      drawDial(dial, buttons, position);
      if (position !== goal) queueDraw();
    };

    const queueDraw = () => {
      if (queued) return;
      queued = requestAnimationFrame(draw);
    };

    window.addEventListener("scroll", queueDraw, { passive: true });
    window.addEventListener("resize", queueDraw);
    draw();
    document.fonts.ready.then(queueDraw);

    return () => {
      mounted = false;
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", queueDraw);
      window.removeEventListener("resize", queueDraw);
    };
  }, []);

  const jumpTo = (stop: number) => {
    const root = zoom.current;
    if (!root) return;
    window.scrollTo({
      top: root.offsetTop + (scrollRange(root) * stop) / LAST,
      behavior: "smooth",
    });
  };

  return (
    <div className="zoom" ref={zoom}>
      <div className="zoom-stage" ref={stage}>
        <section className="zoom-frame zoom-frame-0">
          <SiteHeader />
          <h1>
            Obsessively
            <br />
            built at every
            <br />
            layer.
          </h1>
          <div className="zoom-intro">
            <p>
              Loupe is a design engineering studio. We design and build digital
              products for startups, with the same care on the surface and
              underneath.
            </p>
            <div className="button-row">
              <ButtonLink href="/start">Start a project</ButtonLink>
              <ButtonLink href="/services" tone="outline">
                See our services
              </ButtonLink>
            </div>
          </div>
        </section>
        <section className="zoom-frame zoom-frame-1">
          <Photo name="pair" sizes={PHOTO_SIZES} priority />
          <div className="zoom-copy">
            <h2>You talk to the people building it.</h2>
            <p>
              Your questions go straight to the designer or engineer who can
              answer them.
            </p>
          </div>
        </section>
        <section className="zoom-frame zoom-frame-2">
          <Photo name="two" sizes={PHOTO_SIZES} priority />
          <div className="zoom-copy">
            <h2>One team, from first sketch to release.</h2>
            <p>
              We design it and we build it, so nothing gets lost in a handover.
            </p>
          </div>
        </section>
        <section className="zoom-frame zoom-frame-3">
          <Photo name="laugh" sizes={PHOTO_SIZES} priority />
          <div className="zoom-copy">
            <h2>We care about the parts nobody sees.</h2>
            <p>
              The backend gets the same attention as the interface. That’s
              usually where the trouble hides.
            </p>
            <ButtonLink href="/services">How we work</ButtonLink>
          </div>
        </section>
        <div className="zoom-dial">
          <canvas ref={canvas} aria-hidden="true" />
          <i />
          <nav aria-label="Jump to a part of the opening" ref={labels}>
            {STOPS.map((label, stop) => (
              <button key={label} type="button" onClick={() => jumpTo(stop)}>
                {label}
              </button>
            ))}
          </nav>
          <a href="#layers">Skip</a>
        </div>
      </div>
    </div>
  );
}
