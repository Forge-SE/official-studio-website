import type { Metadata } from "next";
import { NestedFrames } from "../../components/loupe/NestedFrames";
import { SectionHead } from "../../components/loupe/SectionHead";
import {
  CaseHero,
  DiagramFeature,
  FactList,
  FeatureLists,
  NextProject,
  ProgressSteps,
  WordStack,
} from "../../components/work/CaseParts";

// Voyage is a working title. Keep this page saying it was built for a pitch and
// wasn't commissioned, and never identify or describe the operator.
export const metadata: Metadata = {
  title: "Voyage case study",
  description:
    "Voyage shows where every vessel is, who’s on board and what happened on the way. We designed and built it ourselves for a pitch.",
};

export default function VoyagePage() {
  return (
    <main>
      <CaseHero
        name="Voyage"
        title="Where is every vessel right now?"
        intro="Running a fleet on water means knowing where each vessel is, who’s on board and what happened on the way. We designed and built a system that answers all three."
        facts={[
          [
            "What we handled",
            "Design, crew app, office dashboard, port tools, backend, maps and tracking",
          ],
          [
            "How it began",
            "We designed and built this ourselves for a pitch. It wasn’t commissioned, so we don’t name the operator we had in mind",
          ],
        ]}
      >
        <div className="voyage-panel">
          <NestedFrames colors={["ice", "blue", "deep", "spark"]} />
        </div>
      </CaseHero>

      <section className="statement">
        <h2>The office finds out once the paper arrives.</h2>
        <p>
          When logs are written by hand, that’s how long it takes to know what
          happened.
        </p>
      </section>

      <DiagramFeature
        tone="ice"
        title="A voyage"
        text="Choose the vessel, assign the crew, and the office can follow it from departure to arrival."
      >
        <ProgressSteps
          steps={["Planned", "Crewed", "Under way", "Arrived"]}
          current="Under way"
        />
      </DiagramFeature>
      <DiagramFeature
        tone="deep"
        reverse
        title="The live map"
        text="Each vessel sends its position back to shore, so the office sees where it is and which way it’s going."
      >
        <WordStack words={["Position", "Speed", "Heading"]} />
      </DiagramFeature>
      <DiagramFeature
        tone="blue"
        title="Three places, one record"
        text="Crews log from an app on board. Port staff work from their own tools. The office sees both."
      >
        <FactList
          facts={[
            ["On board", "Crew app"],
            ["At the port", "Port tools"],
            ["In the office", "Dashboard"],
          ]}
        />
      </DiagramFeature>

      <SectionHead
        title={
          <>
            What each
            <br />
            person sees
          </>
        }
      />
      <FeatureLists
        short
        groups={[
          {
            title: "The crew",
            items: [
              "Today’s voyage and who’s on it",
              "A log to fill in as things happen",
              "No paper to carry back",
            ],
          },
          {
            title: "Port staff",
            items: [
              "Which vessels are due",
              "Which ones have left",
              "The same record the crew is writing",
            ],
          },
          {
            title: "The office",
            items: [
              "Every vessel on one map",
              "Vessels and crews to assign",
              "Reports on voyages that have finished",
            ],
          },
        ]}
      />
      <NextProject name="Ovaal" href="/work/ovaal" />
    </main>
  );
}
