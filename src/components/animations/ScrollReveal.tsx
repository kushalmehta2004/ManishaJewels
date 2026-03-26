"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fadeUp" | "fadeIn" | "clipReveal" | "scaleUp" | "slideLeft" | "slideRight";
  delay?: number;
  duration?: number;
  stagger?: number;
  start?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  className,
  animation = "fadeUp",
  delay = 0,
  duration = 0.7,
  stagger = 0.08,
  start = "top 85%",
  once = true,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(container, { opacity: 1 });
      return;
    }

    const children = container.children;
    const targets = children.length > 0 ? children : container;

    let fromVars: gsap.TweenVars = {};
    let toVars: gsap.TweenVars = {};

    switch (animation) {
      case "fadeUp":
        fromVars = { opacity: 0, y: 40 };
        toVars = { opacity: 1, y: 0 };
        break;
      case "fadeIn":
        fromVars = { opacity: 0 };
        toVars = { opacity: 1 };
        break;
      case "clipReveal":
        fromVars = { clipPath: "inset(0 100% 0 0)" };
        toVars = { clipPath: "inset(0 0% 0 0)" };
        break;
      case "scaleUp":
        fromVars = { opacity: 0, scale: 0.8 };
        toVars = { opacity: 1, scale: 1 };
        break;
      case "slideLeft":
        fromVars = { opacity: 0, x: 60 };
        toVars = { opacity: 1, x: 0 };
        break;
      case "slideRight":
        fromVars = { opacity: 0, x: -60 };
        toVars = { opacity: 1, x: 0 };
        break;
    }

    gsap.set(targets, fromVars);

    const tween = gsap.to(targets, {
      ...toVars,
      duration,
      delay,
      stagger: children.length > 1 ? stagger : 0,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container,
        start,
        once,
        onEnter: (self) => {
          triggersRef.current.push(self);
        },
      },
    });

    return () => {
      tween.kill();
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
    };
  }, [animation, delay, duration, stagger, start, once]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
