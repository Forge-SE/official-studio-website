import type { photos } from "@/lib/photos";
import { Photo } from "./Photo";

type PhotoTrioProps = {
  className?: string;
  items: { photo: keyof typeof photos; title: string; text: string }[];
};

export function PhotoTrio({ className = "", items }: PhotoTrioProps) {
  return (
    <div className={`trio ${className}`.trim()}>
      {items.map(({ photo, title, text }) => (
        <article key={title}>
          <Photo name={photo} sizes="(max-width: 760px) 100vw, 43vw" />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
