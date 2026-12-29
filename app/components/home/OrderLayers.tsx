import type { ReactNode } from "react";
import { FactList } from "../work/CaseParts";

type LayerProps = {
  level: 1 | 2 | 3 | 4;
  title: string;
  text: string;
  visual: ReactNode;
  children?: ReactNode;
};

function Layer({ level, title, text, visual, children }: LayerProps) {
  return (
    <div className={`layer layer-${level}`}>
      <div className="layer-row">
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        {visual}
      </div>
      {children}
    </div>
  );
}

const ticket = (
  <div className="ticket">
    <div className="ticket-row">
      <b>M0103</b>
      <span className="tag tag-ice">Preparing</span>
      <span className="tag tag-spark">Awaiting payment</span>
    </div>
    <div className="ticket-row muted">
      <span>Till · Pickup</span>
      <span>Just now</span>
    </div>
    <p>
      2× Waakye
      <br />
      2× Sobolo
    </p>
    <p className="muted">Total GHS 110.00</p>
    <div className="ticket-row ticket-actions">
      <span className="ticket-secondary">Take payment</span>
      <span className="ticket-primary">Mark ready</span>
    </div>
  </div>
);

const orderFlow = (
  <div className="order-flow">
    <ol>
      <li>New</li>
      <li className="is-active">Preparing</li>
      <li>Ready</li>
      <li>Completed</li>
    </ol>
    <p>
      Cooking and paying are tracked separately, so an order can be ready and
      still unpaid.
    </p>
  </div>
);

const record = (
  <FactList
    facts={[
      ["Order", "M0103"],
      ["Items", "2 Waakye, 2 Sobolo"],
      ["Total", "GHS 110.00"],
      ["Kitchen", "Preparing"],
      ["Payment", "Awaiting"],
    ]}
  />
);

const network = (
  <div className="network">
    <div>
      <b>The network drops</b>
      <i className="is-offline" />
      <span>The till keeps M0103 safe</span>
    </div>
    <div>
      <b>It comes back</b>
      <i />
      <span>M0103 sends itself</span>
    </div>
  </div>
);

/** One restaurant order, seen at each layer. */
export function OrderLayers() {
  return (
    <Layer
      level={1}
      title="Interface"
      text="What people touch. The type, the spacing, the motion, and what happens when someone taps the wrong thing."
      visual={ticket}
    >
      <Layer
        level={2}
        title="Logic"
        text="What happens after the tap. The rules, the odd cases, and an undo when somebody needs one."
        visual={orderFlow}
      >
        <Layer
          level={3}
          title="Data"
          text="What has to be right. Orders, payments and people, stored so the next feature has somewhere to go."
          visual={record}
        >
          <Layer
            level={4}
            title="Infrastructure"
            text="What keeps it all running. Hosting, monitoring and releases, sized for where you are today."
            visual={network}
          />
        </Layer>
      </Layer>
    </Layer>
  );
}
