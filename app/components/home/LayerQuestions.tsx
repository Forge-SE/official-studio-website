import { Icon, type IconName } from "../loupe/Icons";

const LAYERS: {
  title: string;
  icon: IconName;
  tone: string;
  questions: string[];
}[] = [
  {
    title: "Interface",
    icon: "phone",
    tone: "tone-ice",
    questions: [
      "Can you use it with one thumb, in a hurry?",
      "What does it say when something goes wrong?",
      "Is there anything on this screen nobody would miss?",
    ],
  },
  {
    title: "Logic",
    icon: "logic",
    tone: "tone-blue",
    questions: [
      "What if someone taps it twice?",
      "What if they stop halfway and come back tomorrow?",
      "Can they undo it?",
    ],
  },
  {
    title: "Data",
    icon: "data",
    tone: "tone-deep",
    questions: [
      "Who’s allowed to see this?",
      "If two people change it at once, who wins?",
      "Could we explain this record to someone in a year?",
    ],
  },
  {
    title: "Infrastructure",
    icon: "link",
    tone: "tone-outline",
    questions: [
      "What happens when the network drops?",
      "How do we find out it’s broken before a customer tells us?",
      "What does it cost to run while it’s still small?",
    ],
  },
];

export function LayerQuestions() {
  return (
    <div className="layer-questions">
      {LAYERS.map(({ title, icon, tone, questions }) => (
        <section key={title} className={tone}>
          <Icon name={icon} />
          <h3>{title}</h3>
          <ul>
            {questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
