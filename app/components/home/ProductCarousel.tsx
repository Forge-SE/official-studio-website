"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import ovaalLogo from "@/public/products/ovaal.svg";
import ovaalPhoto from "@/public/products/ovaal.webp";
import voyaLogo from "@/public/products/voya.svg";
import voyaPhoto from "@/public/products/voya.webp";
import { Arrow } from "../loupe/Icons";

const PRODUCTS: {
  name: string;
  text: string;
  href: string;
  site: string;
  logo: StaticImageData;
  photo: StaticImageData;
  alt: string;
}[] = [
  {
    name: "Ovaal",
    text: "One platform to run a restaurant: orders, kitchen, payments, stock and daily numbers.",
    href: "https://ovaal.xyz",
    site: "ovaal.xyz",
    logo: ovaalLogo,
    photo: ovaalPhoto,
    alt: "Restaurant staff at a counter with a till, talking to a customer",
  },
  {
    name: "Voya",
    text: "Plan a trip with friends, agree the budget and split the cost.",
    href: "https://voyaa.xyz",
    site: "voyaa.xyz",
    logo: voyaLogo,
    photo: voyaPhoto,
    alt: "Two friends in sunglasses posing together on a trip",
  },
];

const LAST = PRODUCTS.length - 1;

/** Swipe, scroll or use the buttons, which only show when the cards don't all fit. Each slide links to the product's site. */
export function ProductCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    const update = () => {
      const range = list.scrollWidth - list.clientWidth;
      setScrolls(range > 1);
      setCurrent(range > 1 ? Math.round((list.scrollLeft / range) * LAST) : 0);
    };

    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  const show = (index: number) => {
    const list = track.current;
    if (!list) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: ((list.scrollWidth - list.clientWidth) * index) / LAST,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section className="products" aria-labelledby="products-title">
      <div className="products-head">
        <h2 id="products-title">Products we’ve worked on</h2>
        <div className="products-buttons" hidden={!scrolls}>
          <button
            type="button"
            aria-label="Previous product"
            disabled={current === 0}
            onClick={() => show(current - 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next product"
            disabled={current === LAST}
            onClick={() => show(current + 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <ul className="products-track" ref={track}>
        {PRODUCTS.map((product) => (
          <li key={product.name}>
            <a href={product.href} target="_blank" rel="noopener">
              <Image
                className="product-photo"
                src={product.photo}
                alt={product.alt}
                sizes="(max-width: 760px) 74vw, (max-width: 1000px) 46vw, 32vw"
              />
              <div className="name-plate tone-deep">
                <h3>
                  <Image src={product.logo} alt={product.name} />
                </h3>
                <p>{product.text}</p>
                <span className="button button-white">
                  Visit {product.site}
                  <Arrow />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
