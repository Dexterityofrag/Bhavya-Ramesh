"use client";

import { useEffect, useRef, useState } from "react";

// Mirrors sectionProgress() from the static build: 0…1 across a tall pinned section.
function sectionProgress(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const total = r.height - vh;
  const scrolled = Math.min(Math.max(-r.top, 0), total);
  return total > 0 ? scrolled / total : 0;
}

// Returns the active discrete state index for a scroll-pinned section.
// `thresholds` are upper bounds; the last bucket runs to 1.
export function useScrollState(thresholds: number[]): {
  ref: React.RefObject<HTMLElement>;
  state: number;
} {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tick = () => {
      const p = sectionProgress(el);
      let s = thresholds.length;
      for (let i = 0; i < thresholds.length; i++) {
        if (p < thresholds[i]) {
          s = i;
          break;
        }
      }
      setState(s);
    };
    window.addEventListener("scroll", tick, { passive: true });
    tick();
    return () => window.removeEventListener("scroll", tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, state };
}

// Even N-bucket variant (highlights): idx = floor(p * N).
export function useScrollIndex(n: number): {
  ref: React.RefObject<HTMLElement>;
  index: number;
} {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tick = () => {
      const p = sectionProgress(el);
      setIndex(Math.min(n - 1, Math.floor(p * n + 0.0001)));
    };
    window.addEventListener("scroll", tick, { passive: true });
    tick();
    return () => window.removeEventListener("scroll", tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  return { ref, index };
}
