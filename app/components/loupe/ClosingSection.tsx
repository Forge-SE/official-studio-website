import type { ReactNode } from "react";
import { ArcTiles } from "./ArcTiles";
import { ButtonLink } from "./ButtonLink";

const ANGLES = [
  270, 180, 180, 90, 90, 0, 180, 270, 0, 180, 0, 270, 90, 270, 270,
];

export function ClosingSection({ title }: { title?: ReactNode }) {
  return (
    <section className="closing">
      <div className="closing-copy">
        <h2>
          {title ?? (
            <>
              What are you
              <br />
              building?
            </>
          )}
        </h2>
        <p>Tell us where it is today, even if that’s a note on your phone.</p>
        <div className="button-row">
          <ButtonLink href="/start">Start a project</ButtonLink>
          <ButtonLink href="/start" tone="outline">
            Talk to an engineer
          </ButtonLink>
        </div>
      </div>
      <div className="arc-panel">
        <ArcTiles rows={3} angles={ANGLES} />
      </div>
    </section>
  );
}
