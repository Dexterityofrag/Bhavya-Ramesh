"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroSparkles = dynamic(() => import("./three/HeroSparkles"), { ssr: false });

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section className="hero">
      <video
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/img/hero-bg.png"
        style={videoOk ? undefined : { display: "none" }}
        onError={() => setVideoOk(false)}
      >
        <source src="/assets/video/hero.mp4" type="video/mp4" />
      </video>

      <HeroSparkles />
      <div className="hero__overlay" />

      <div className="hero__inner">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <h1 className="hero__title">
            <span className="g">Wear your</span>
            <br />
            <span className="g">Subversion</span>
          </h1>
          <p className="hero__sub">
            Sculptural artifacts designed to be lived in. Forget the rules of gender; embrace the
            weight of identity.
          </p>
          <a className="cta cta--pink" href="#">
            Discover Our Jewellery
            <img src="/assets/icons/arrow_outward.svg" alt="" />
          </a>
        </motion.div>
      </div>

      <div className="hero__labels">
        <span>New Arrivals</span>
        <span>Why We Exist</span>
      </div>
    </section>
  );
}
