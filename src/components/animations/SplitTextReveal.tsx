"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "blockquote";
  delay?: number;
  stagger?: number;
  start?: string;
}

export function SplitTextReveal({
  children,
  className,
  as: Component = "h2",
  delay = 0,
  stagger = 0.08,
  start = "top 85%",
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const words = container.querySelectorAll(".word");

    gsap.set(words, { opacity: 0, y: 40 });

    const tween = gsap.to(words, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      delay,
      stagger,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container,
        start,
        once: true,
        onEnter: (self) => {
          triggerRef.current = self;
        },
      },
    });

    return () => {
      tween.kill();
      if (triggerRef.current) {
        triggerRef.current.kill();
      }
    };
  }, [delay, stagger, start]);

  // Split text into words
  const words = children.split(" ").map((word, i) => (
    <span key={i} className="word inline-block mr-[0.25em]">
      {word}
    </span>
  ));

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Component className={cn(className)}>{words}</Component>
    </div>
  );
}
