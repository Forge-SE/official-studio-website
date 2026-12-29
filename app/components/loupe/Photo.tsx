import Image from "next/image";
import { photos } from "@/lib/photos";

type PhotoProps = {
  name: keyof typeof photos;
  sizes: string;
  priority?: boolean;
  /** Use when the photo repeats something already described nearby. */
  decorative?: boolean;
  className?: string;
};

export function Photo({ name, decorative = false, ...props }: PhotoProps) {
  const { src, alt } = photos[name];
  return <Image src={src} alt={decorative ? "" : alt} {...props} />;
}
