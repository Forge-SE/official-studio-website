import type { CSSProperties } from "react";
import { LoupeSymbol } from "../loupe/Logo";
import { Photo } from "../loupe/Photo";

const STORY =
  "A loupe is the small lens experts use to see how well something is made. We hold our work to that standard.";

/**
 * The words darken one by one as you scroll. The motion is all in loupe.css, so
 * without it this is a plain section.
 */
export function LoupeStory() {
  return (
    <section className="loupe-story">
      <h2>Why Loupe?</h2>
      <p className="story-text">
        {STORY.split(" ").map((word, index) => (
          <span key={index} style={{ "--word": index } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </p>
      <div className="story-card">
        <Photo name="board" sizes="100vw" />
        <div className="name-plate tone-blue">
          <h3>Forge Studios is now Loupe Studios</h3>
          <p>Say it like “loop”.</p>
          <LoupeSymbol height={30} />
        </div>
      </div>
    </section>
  );
}
