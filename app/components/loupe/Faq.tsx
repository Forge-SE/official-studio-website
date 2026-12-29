import { Icon } from "./Icons";

type FaqProps = {
  title: string;
  items: { question: string; answer: string }[];
};

export function Faq({ title, items }: FaqProps) {
  return (
    <section className="faq">
      <h2>{title}</h2>
      <div>
        {items.map(({ question, answer }, index) => (
          <details key={question} open={index === 0}>
            <summary>
              {question}
              <Icon name="plus" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
