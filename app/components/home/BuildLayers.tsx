import type { ReactNode } from "react";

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

const signUpForm = (
  <div className="sample-form">
    <b>Create your account</b>
    <div className="sample-field">
      <span>Name</span>
      <span className="sample-input">Ama Mensah</span>
    </div>
    <div className="sample-field">
      <span>Email</span>
      <span className="sample-input is-flagged">ama@example</span>
      <span className="sample-hint">
        This looks unfinished. Did you mean ama@example.com?
      </span>
    </div>
    <span className="sample-button">Create account</span>
  </div>
);

const signUpSteps = (
  <div className="step-flow">
    <ol>
      <li>Tapped</li>
      <li className="is-active">Checked</li>
      <li>Saved</li>
      <li>Welcomed</li>
    </ol>
    <p>
      Tap the button twice by accident and you still get one account, and one
      welcome email.
    </p>
  </div>
);

const RECORD = [
  ["Name", "Ama Mensah"],
  ["Email", "ama@example.com"],
  ["Email confirmed", "Not yet"],
  ["Password", "Scrambled, never readable"],
  ["Who can see this", "Ama and support"],
];

const record = (
  <dl className="fact-list">
    {RECORD.map(([term, detail]) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{detail}</dd>
      </div>
    ))}
  </dl>
);

const release = (
  <div className="release">
    <div>
      <b>An update goes wrong</b>
      <i className="is-broken" />
      <span>We get an alert</span>
    </div>
    <div>
      <b>The last good version returns</b>
      <i />
      <span>People can keep signing up</span>
    </div>
  </div>
);

/** One everyday action, creating an account, seen at each layer. */
export function BuildLayers() {
  return (
    <Layer
      level={1}
      title="Interface"
      text="What people touch. The type, the spacing, the motion, and what happens when someone gets something wrong."
      visual={signUpForm}
    >
      <Layer
        level={2}
        title="Logic"
        text="What happens after the tap. The rules, the odd cases, and an undo when somebody needs one."
        visual={signUpSteps}
      >
        <Layer
          level={3}
          title="Data"
          text="What has to be right. People, permissions and history, stored so the next feature has somewhere to go."
          visual={record}
        >
          <Layer
            level={4}
            title="Infrastructure"
            text="What keeps it all running. Hosting, monitoring and releases, sized for where you are today."
            visual={release}
          />
        </Layer>
      </Layer>
    </Layer>
  );
}
