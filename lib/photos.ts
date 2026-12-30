// Stock photos from the design. Replace the files in public/img to swap them.
import boardImage from "@/public/img/board.webp";
import handsImage from "@/public/img/hands.webp";
import laughImage from "@/public/img/laugh.webp";
import mentorImage from "@/public/img/mentor.webp";
import pairImage from "@/public/img/pair.webp";
import smileImage from "@/public/img/smile.webp";
import twoImage from "@/public/img/two.webp";

export const photos = {
  pair: {
    src: pairImage,
    alt: "Two people looking closely at a screen together",
  },
  two: { src: twoImage, alt: "Two people working side by side on laptops" },
  laugh: { src: laughImage, alt: "Two people laughing together" },
  mentor: {
    src: mentorImage,
    alt: "One person showing another something on a laptop",
  },
  hands: {
    src: handsImage,
    alt: "Someone checking a build on a phone beside a laptop",
  },
  board: {
    src: boardImage,
    alt: "A designer leaning in to check app sketches on a whiteboard",
  },
  smile: { src: smileImage, alt: "Two people leaning over a laptop" },
};
