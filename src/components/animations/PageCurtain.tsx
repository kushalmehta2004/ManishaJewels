"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function PageCurtain() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    const curtain = curtainRef.current;
    if (!curtain) return;

    const tl = gsap.timeline({
      onComplete: () => setIsVisible(false),
    });

    tl.to(curtain, {
      scaleY: 0,
      duration: 0.8,
      ease: "power3.inOut",
      transformOrigin: "top",
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={curtainRef}
      className="fixed inset-0 z-[9999] bg-rose-dark flex items-center justify-center"
      style={{ transformOrigin: "top" }}
    >
      <div className="text-center">
        <h1
          className="font-serif italic text-4xl md:text-6xl text-blush"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Manisha Jewels
        </h1>
        <p className="mt-4 text-gold-light text-micro tracking-[0.3em]">
          LOADING
        </p>
      </div>
    </div>
  );
}
