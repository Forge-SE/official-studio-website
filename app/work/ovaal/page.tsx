import type { Metadata } from "next";
import { Photo } from "../../components/loupe/Photo";
import { SectionHead } from "../../components/loupe/SectionHead";
import {
  CaseHero,
  FeatureLists,
  NextProject,
  PhotoFeature,
} from "../../components/work/CaseParts";

export const metadata: Metadata = {
  title: "Ovaal case study",
  description:
    "Ovaal is a restaurant system built for how Ghana actually runs: mobile money, local taxes, busy counters and patchy internet.",
};

const ORDER_STEPS = [
  {
    title: "Ordered",
    text: "A cashier taps it in, or a guest scans the code at the table.",
  },
  {
    title: "Cooked",
    text: "Each dish goes to the right station. Drinks to the bar, food to the kitchen.",
  },
  {
    title: "Ready",
    text: "It shows on the Ready screen, and the customer can get a text.",
  },
  {
    title: "Paid",
    text: "Cash, bank transfer, mobile money or card, matched to that order.",
  },
  {
    title: "Known",
    text: "Sales, stock and cash add up, and the owner gets an email every morning.",
  },
];

// Only features that are live today belong in this list.
const FEATURES = [
  {
    title: "Till",
    items: [
      "Dine-in, pickup and delivery",
      "Choices, spice levels and kitchen notes",
      "Discount codes, with a manager’s PIN for bigger ones",
      "Refunds and voids, always with a reason",
    ],
  },
  {
    title: "Kitchen",
    items: [
      "Kitchen and bar stations",
      "The same dish from several orders, cooked together",
      "A one-tap view for baristas",
      "Printed station tickets",
    ],
  },
  {
    title: "Guests",
    items: [
      "Order ahead at the counter",
      "A shared tab for the table",
      "Call a waiter or ask for the bill",
      "Five looks for the menu",
    ],
  },
  {
    title: "Money",
    items: [
      "MoMo to the guest’s phone",
      "Card and MoMo on the guest’s own phone",
      "NHIL, GETFund and VAT on every bill",
      "A daily money check",
    ],
  },
  {
    title: "Menu and stock",
    items: [
      "Import a menu from a file or a photo",
      "Mark a dish sold out",
      "Recipes that reduce stock as you sell",
      "A stock count each shift",
    ],
  },
  {
    title: "Team",
    items: [
      "A PIN for every member of staff",
      "Permissions by role",
      "A floor plan you can rearrange",
      "Several branches, one menu",
    ],
  },
];

export default function OvaalPage() {
  return (
    <main>
      <CaseHero
        name="Ovaal"
        title="The till that keeps going when the network goes."
        intro="Ovaal is a restaurant system built for how Ghana actually runs: mobile money, local taxes, busy counters and patchy internet. We design it, build it and run it ourselves, so when something is awkward, it’s ours to fix."
        facts={[
          [
            "What we handle",
            "Product design, engineering, infrastructure, support",
          ],
          [
            "Status",
            "Past its pilot, and heading for a public launch in early 2027",
          ],
        ]}
      >
        <div className="ovaal-photo">
          <Photo name="counter" sizes="(max-width: 760px) 100vw, 83vw" priority />
        </div>
      </CaseHero>

      <section className="statement">
        <h2>Most tills are made for places where everyone pays by card.</h2>
        <p>
          Here, guests pay with MoMo and cash, orders get lost between the
          counter and the kitchen, and the internet drops in the middle of
          lunch.
        </p>
      </section>

      <section className="order-steps">
        <h2>One order, start to finish</h2>
        <ol>
          {ORDER_STEPS.map(({ title, text }) => (
            <li key={title}>
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <PhotoFeature
        tone="ice"
        photo="lunch"
        title="The network drops"
        text="Staff who’ve used the till before can still sign in with their PIN and keep taking cash orders. When the connection comes back, the orders send themselves. Nobody at the counter has to do anything."
      />
      <PhotoFeature
        tone="blue"
        reverse
        photo="till"
        title="Getting paid by MoMo"
        text="Staff pick the network and type the guest’s number, and a prompt arrives on the guest’s phone. Every order then shows as paid, waiting or failed, so nobody has to trust a screenshot."
      />
      <PhotoFeature
        tone="deep"
        photo="table"
        title="Ordering from the table"
        text="Scan the code, type a name, order. There’s no app to download and no account to make. If the drinks were good, “Another round” brings them again in one tap."
      />
      <PhotoFeature
        tone="ice"
        reverse
        photo="grill"
        title="The kitchen"
        text="A new ticket sounds an alarm in the kitchen. It moves from new to preparing to ready, one tap each time, and the oldest orders stand out."
      />
      <PhotoFeature
        tone="blue"
        photo="close"
        title="Closing time"
        text="Count the cash and type it in. Ovaal shows what should be there and what’s missing, so a problem is found tonight and not at the end of the month."
      />
      <PhotoFeature
        tone="deep"
        reverse
        photo="owner"
        title="The owner"
        text="Today’s sales, orders and stock, on a phone, from anywhere."
      />

      <SectionHead
        title={
          <>
            The parts you
            <br />
            don’t notice
          </>
        }
      >
        A restaurant runs on small things going right. These are in Ovaal today.
      </SectionHead>
      <FeatureLists groups={FEATURES} />

      <section className="statement">
        <h2>It runs on what you already own</h2>
        <p>
          Ovaal opens in the browser on a tablet, a laptop or a phone, in
          English or French. There’s no special till to buy before you can
          start.
        </p>
      </section>
      <section className="statement statement-next">
        <h2>What’s next</h2>
        <p>
          We’re building apps for the App Store and Google Play, and easier ways
          for a table to share the bill.
        </p>
        <p className="muted">
          Ovaal, by Loupe Studios. The photos show restaurants in general, not
          Ovaal customers.
        </p>
      </section>
      <NextProject name="Noma" href="/work/noma" />
    </main>
  );
}
