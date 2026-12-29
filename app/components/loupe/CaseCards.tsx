import { Arrow } from "./Icons";
import { NestedFrames } from "./NestedFrames";
import { Photo } from "./Photo";
import { TransitionLink } from "./TransitionLink";

function LookCloser() {
  return (
    <span className="look-closer">
      Look closer
      <Arrow />
    </span>
  );
}

export function AskApprovePaid() {
  return (
    <div className="ask-stack">
      <span>Ask.</span>
      <span>Approve.</span>
      <span>Paid.</span>
    </div>
  );
}

export function CaseCards() {
  return (
    <>
      <TransitionLink className="case-card case-ovaal" href="/work/ovaal">
        <div className="case-copy">
          <span className="label-pill">Case study</span>
          <h3>Ovaal</h3>
          <p>The restaurant system that keeps going when the network goes.</p>
          <LookCloser />
        </div>
        <div className="case-photo">
          <Photo name="counter" sizes="(max-width: 760px) 100vw, 62vw" />
        </div>
      </TransitionLink>
      <div className="case-pair">
        <TransitionLink className="case-card case-noma" href="/work/noma">
          <span className="label-pill">Case study</span>
          <AskApprovePaid />
          <div>
            <h3>Noma</h3>
            <p>Company spending, built around mobile money.</p>
            <LookCloser />
          </div>
        </TransitionLink>
        <TransitionLink className="case-card case-voyage" href="/work/voyage">
          <span className="label-pill">Case study</span>
          <NestedFrames colors={["blue", "ice", "deep", "spark"]} />
          <div>
            <h3>Voyage</h3>
            <p>Vessels, crews and voyages on one screen.</p>
            <LookCloser />
          </div>
        </TransitionLink>
      </div>
    </>
  );
}
