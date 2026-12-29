import type { ReactNode } from "react";

type SectionHeadProps = {
  id?: string;
  title: ReactNode;
  children?: ReactNode;
};

export function SectionHead({ id, title, children }: SectionHeadProps) {
  return (
    <section className="section-head" id={id}>
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </section>
  );
}
