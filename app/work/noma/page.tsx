import type { Metadata } from "next";
import { ButtonLink } from "../../components/loupe/ButtonLink";
import { AskApprovePaid } from "../../components/loupe/CaseCards";
import {
  CaseHero,
  DiagramFeature,
  FactList,
  NextProject,
  ProgressSteps,
  WordStack,
} from "../../components/work/CaseParts";

export const metadata: Metadata = {
  title: "Noma case study",
  description:
    "Noma is company spending built around mobile money. People ask, get approved and are paid on their phone, while finance can see every cedi.",
};

// TODO: point this at Noma's own sign-up page once there is a link for it.
const NOMA_SIGN_UP_URL = "/start";

export default function NomaPage() {
  return (
    <main>
      <CaseHero
        name="Noma"
        title="Company spending, built around mobile money."
        intro="Someone buys fuel for a site visit, keeps the receipt and waits weeks to be paid back. Noma lets them ask, get approved and be paid on their phone, while finance can see every cedi."
        facts={[
          [
            "What we handle",
            "Product design, mobile app, web console, engineering",
          ],
          ["Status", "Ready for teams to join"],
        ]}
      >
        <div className="noma-panel">
          <AskApprovePaid />
        </div>
      </CaseHero>

      <section className="statement">
        <h2>Spending runs on cash advances and stapled receipts.</h2>
        <p>
          In a lot of growing companies, finance pieces it together at the end
          of the month, after the money has gone.
        </p>
      </section>

      <DiagramFeature
        tone="deep"
        title="We began with the wallet"
        text="Most spending tools begin with a company card. We began with the wallet people already use, so people are paid by mobile money on MTN, Telecel or AT."
      >
        <WordStack words={["MTN", "Telecel", "AT"]} />
      </DiagramFeature>
      <DiagramFeature
        tone="ice"
        reverse
        title="Asking"
        text="Enter the amount, photograph the receipt and send. You can see where your request is without chasing anyone."
      >
        <ProgressSteps
          steps={["Amount", "Receipt", "Sent", "Paid"]}
          current="Sent"
        />
      </DiagramFeature>
      <DiagramFeature
        tone="blue"
        title="Approving"
        text="Finance writes the rules once. Everyone gets the same answer to the same question."
      >
        <div className="rule-cards">
          <div>
            <span>Say, under GHS 100</span>
            <b>Goes straight through</b>
          </div>
          <div>
            <span>Say, over GHS 2,000</span>
            <b>Waits for a signature</b>
          </div>
        </div>
      </DiagramFeature>

      <section className="approval-chain">
        <h2>Who has to say yes?</h2>
        <p>You decide the order. Noma remembers it.</p>
        <ol>
          {["Employee", "Manager", "Finance", "Admin"].map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ol>
      </section>

      <DiagramFeature
        tone="ice"
        reverse
        title="The budget"
        text="Before anyone taps approve, they see what the request does to the department’s budget. As spending gets close to the limit, Noma says so."
      >
        <div className="budget-bar">
          <i style={{ flex: 5 }}>
            <b>Spent</b>
          </i>
          <i style={{ flex: 2 }}>
            <b>This request</b>
          </i>
          <i style={{ flex: 4 }}>
            <b>Left</b>
          </i>
        </div>
      </DiagramFeature>
      <DiagramFeature
        tone="deep"
        title="The record"
        text="The receipt, the approval and the payment sit together, with who did what and when."
      >
        <FactList
          facts={[
            ["Asked", "With a photo of the receipt"],
            ["Approved", "With a name and a time"],
            ["Paid", "With the MoMo reference"],
          ]}
        />
      </DiagramFeature>

      <section className="statement">
        <h2>Mobile money doesn’t come back</h2>
        <p>
          Once a payment goes, it’s gone. So the checks happen first, a double
          tap never pays twice, and Noma confirms each payment went through
          instead of assuming it did.
        </p>
      </section>
      <section
        className="statement statement-next"
        style={{ paddingTop: 0 }}
      >
        <h2>Two screens, two jobs</h2>
        <p>
          A phone app for people out spending, and a desktop console for the
          people keeping watch.
        </p>
        <p>
          <ButtonLink href={NOMA_SIGN_UP_URL} tone="blue">
            Bring your team on
          </ButtonLink>
        </p>
      </section>
      <NextProject name="Voyage" href="/work/voyage" />
    </main>
  );
}
