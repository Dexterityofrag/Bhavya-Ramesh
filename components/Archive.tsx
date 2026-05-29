"use client";

import type { CSSProperties } from "react";
import { useScrollState } from "@/hooks/useSectionProgress";
import type { Collection } from "@/lib/content";

type Float = { cls: string; img: string; alt: string; style: CSSProperties };

const floats: Float[] = [
  { cls: "f--mermaid", img: "/assets/img/archive-6.png", alt: "Mermaid necklace", style: { ["--x" as string]: "40%", ["--y" as string]: "42%", ["--w" as string]: "280px", ["--x1" as string]: "13%", ["--y1" as string]: "40%" } },
  { cls: "f--skull", img: "/assets/img/archive-2.png", alt: "Skull ring", style: { ["--x" as string]: "18%", ["--y" as string]: "30%", ["--w" as string]: "170px", ["--x1" as string]: "9%", ["--y1" as string]: "64%" } },
  { cls: "f--shades", img: "/assets/img/chameli-silver-cutout.png", alt: "Chameli Sunglasses", style: { ["--x" as string]: "11%", ["--y" as string]: "72%", ["--w" as string]: "200px", ["--x1" as string]: "11%", ["--y1" as string]: "86%" } },
  { cls: "f--beaded", img: "/assets/img/archive-4.png", alt: "Beaded necklace", style: { ["--x" as string]: "78%", ["--y" as string]: "40%", ["--w" as string]: "200px", ["--x1" as string]: "88%", ["--y1" as string]: "40%" } },
  { cls: "f--earrings", img: "/assets/img/archive-8.png", alt: "Dagger earrings", style: { ["--x" as string]: "58%", ["--y" as string]: "64%", ["--w" as string]: "115px", ["--x1" as string]: "82%", ["--y1" as string]: "64%" } },
  { cls: "f--dagger", img: "/assets/img/archive-8.png", alt: "Dagger pendant", style: { ["--x" as string]: "92%", ["--y" as string]: "66%", ["--w" as string]: "125px", ["--x1" as string]: "94%", ["--y1" as string]: "66%" } },
];

export default function Archive({ collections }: { collections: Collection[] }) {
  const { ref, state } = useScrollState([0.33, 0.7]);

  return (
    <section
      className={`archive is-state-${state}`}
      id="archive"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="archive__sticky">
        <div className="archive__floats">
          {floats.map((f) => (
            <a key={f.cls} href="#" className={`f ${f.cls}`} style={f.style}>
              <img src={f.img} alt={f.alt} />
            </a>
          ))}
        </div>

        <div className="archive__copy">
          <p className="eyebrow">The Archive</p>
          <p className="archive__lede">
            Not just collections. Different states of <em>expression</em>. Each drop explores a{" "}
            <em>new identity</em> shaped by myth, movement, and rebellion. Find the one that feels
            like you.
          </p>
        </div>

        <div className="archive__nav" aria-hidden="true">
          <button className="archive__arrow" type="button">
            <img src="/assets/icons/arrow_back_ios_new.svg" alt="" />
          </button>
          <button className="archive__arrow" type="button">
            <img src="/assets/icons/arrow_left_alt.svg" alt="" style={{ transform: "scaleX(-1)" }} />
          </button>
        </div>

        <div className="archive__grid">
          {collections.map((c) => (
            <a className="coll" href="#" key={c.handle}>
              <img src={c.image} alt="" />
              <h3>{c.title}</h3>
              <p>{c.tagline}</p>
              <span className="vm">View More</span>
            </a>
          ))}
        </div>

        <div className="archive__dots" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className={i === state ? "is-on" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
