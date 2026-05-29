"use client";

import { motion } from "framer-motion";
import type { Testimonial } from "@/lib/content";

const socials = [
  { img: "/assets/img/social-facebook.png", alt: "Facebook" },
  { img: "/assets/img/social-youtube.png", alt: "YouTube" },
  { img: "/assets/img/social-instagram.png", alt: "Instagram" },
];

export default function AsWorn({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="aswon">
      <div className="aswon__head">
        <div>
          <p className="eyebrow">As Worn</p>
          <h2 className="display">
            Jewellery, lived in and<br />made your own.
          </h2>
        </div>
        <div className="aswon__intro">
          <p>From everyday moments to standout fits — this is how the pieces come alive.</p>
          <p>
            <strong>Tag @bhavyaramesh</strong> and show us how you wear it.
          </p>
        </div>
      </div>

      <div className="aswon__grid">
        {testimonials.map((t, i) => (
          <motion.figure
            className="aswon__card"
            key={t.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <img src={t.image} alt={t.name} />
            <div className="aswon__social" aria-hidden="true">
              {socials.map((s) => (
                <a href="#" key={s.alt}>
                  <img src={s.img} alt={s.alt} />
                </a>
              ))}
            </div>
            <figcaption>
              <h4>{t.name}</h4>
              <p>{t.quote}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <a className="view-more" href="#">View More</a>
    </section>
  );
}
