"use client";

import { useScrollIndex } from "@/hooks/useSectionProgress";

const N = 5;

export default function Highlights() {
  const { ref, index } = useScrollIndex(N);

  return (
    <section
      className={`hl is-p${index}`}
      id="hl"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="hl__sticky">
        <div className="hl__lotus" aria-hidden="true">
          <img src="/assets/img/lotus.png" alt="" />
        </div>

        <div className="hl__panels">
          <div className={`hl__panel hl__panel--intro${index === 0 ? " is-active" : ""}`} data-panel="0">
            <p className="eyebrow">Our Highlights</p>
            <h2 className="display">What makes it different?</h2>
            <p className="hl__lede">
              Nothing here is accidental. Each design is a collision of heritage, experimentation,
              and identity — crafted for those who refuse to disappear.
            </p>
          </div>

          <div className={`hl__panel hl__panel--art-right${index === 1 ? " is-active" : ""}`} data-panel="1">
            <div className="hl__copy">
              <h3>Made in Silver</h3>
              <p>Crafted with precision using high-quality silver, built to last and evolve with you.</p>
            </div>
            <div className="hl__art hl__art--product">
              <img src="/assets/img/chameli-silver-cutout.png" alt="" />
            </div>
          </div>

          <div className={`hl__panel hl__panel--photo-left${index === 2 ? " is-active" : ""}`} data-panel="2">
            <div className="hl__art hl__art--photo">
              <img src="/assets/img/highlight-not-just-jewellery.png" alt="" />
            </div>
            <div className="hl__copy">
              <h3>Not Just<br />Jewellery</h3>
              <p>Designed as objects of expression, not accessories.</p>
            </div>
          </div>

          <div className={`hl__panel hl__panel--photo-left${index === 3 ? " is-active" : ""}`} data-panel="3">
            <div className="hl__art hl__art--photo">
              <img src="/assets/img/highlight-rooted-in-culture.png" alt="" />
            </div>
            <div className="hl__copy">
              <h3>Rooted in Culture</h3>
              <p>Inspired by mythology, reimagined for today.</p>
            </div>
          </div>

          <div className={`hl__panel hl__panel--photo-full${index === 4 ? " is-active" : ""}`} data-panel="4">
            <div className="hl__art hl__art--photo">
              <img src="/assets/img/highlight-gender-fluid.png" alt="" />
            </div>
            <div className="hl__copy">
              <h3>Gender Fluid Design</h3>
              <p>Inspired by mythology, reimagined for today.</p>
            </div>
          </div>
        </div>

        <div className="hl__dots" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={i === index ? "is-on" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
