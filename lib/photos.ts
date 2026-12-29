// Stock photos from the design. Replace the files in public/img to swap them.
import closeImage from "@/public/img/r-close.webp";
import counterImage from "@/public/img/r-counter.webp";
import grillImage from "@/public/img/r-grill.webp";
import handsImage from "@/public/img/hands.webp";
import laughImage from "@/public/img/laugh.webp";
import lunchImage from "@/public/img/r-lunch.webp";
import mentorImage from "@/public/img/mentor.webp";
import ownerImage from "@/public/img/r-owner.webp";
import pairImage from "@/public/img/pair.webp";
import smileImage from "@/public/img/smile.webp";
import tableImage from "@/public/img/r-table.webp";
import tillImage from "@/public/img/r-till.webp";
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
  smile: { src: smileImage, alt: "Two people leaning over a laptop" },
  counter: {
    src: counterImage,
    alt: "Restaurant staff behind a counter with a till, talking to a customer",
  },
  lunch: { src: lunchImage, alt: "Customers queuing for food at a busy lunch" },
  till: { src: tillImage, alt: "A cashier at a counter beside a till" },
  table: { src: tableImage, alt: "Food and drinks on a restaurant table" },
  grill: { src: grillImage, alt: "Two cooks at a smoky grill in Osu, Accra" },
  close: { src: closeImage, alt: "An empty restaurant at night" },
  owner: {
    src: ownerImage,
    alt: "A man standing beside a buffet in a bright restaurant",
  },
};
