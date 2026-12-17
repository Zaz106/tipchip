"use client";

import { useEffect, useRef } from "react";
import styles from "./Smoke.module.css";

/**
 * Purple smoke along the bottom of its (positioned) parent: solid at the
 * parent's bottom edge, rising and fading to white above it, and spilling a
 * short, soft fade into the section below. It is one layer across the
 * boundary, so there is no seam. The parent must not clip vertically, and the
 * next section should sit above it (position: relative; z-index: 1).
 *
 * Transform and opacity animation only, paused off screen, still under
 * prefers-reduced-motion.
 */
export function Smoke({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.paused = String(!entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={[styles.smoke, className].filter(Boolean).join(" ")} aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <span key={`p${i}`} className={`${styles.plume} ${styles[`p${i + 1}`]}`} />
      ))}
      <span className={`${styles.swirl} ${styles.s1}`} />
      <span className={`${styles.swirl} ${styles.s2}`} />
    </div>
  );
}
