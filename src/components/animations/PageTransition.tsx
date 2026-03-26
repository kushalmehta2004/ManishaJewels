"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

export function PageTransition() {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const prevPathname = useRef<string>(pathname);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [, setIsAnimating] = useState(false);
  const isFirstLoad = useRef(true);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const panel = panelRef.current;
    if (!panel) return;

    // Create the transition timeline
    timelineRef.current = gsap.timeline({
      paused: true,
      onStart: () => setIsAnimating(true),
      onComplete: () => setIsAnimating(false),
    });

    // Set initial state - hidden
    gsap.set(panel, {
      scaleY: 0,
      transformOrigin: "bottom",
    });

    // Build the transition sequence:
    // 1. Wipe IN from bottom (scaleY 0→1, 200ms, power2.inOut)
    // 2. Brief hold (~100ms)
    // 3. Wipe OUT upward (scaleY 1→0, transform-origin: top, 300ms, power2.inOut)
    timelineRef.current
      .to(panel, {
        scaleY: 1,
        duration: 0.2,
        ease: "power2.inOut",
        transformOrigin: "bottom",
      })
      .to(panel, {
        duration: 0.1,
      })
      .to(panel, {
        scaleY: 0,
        duration: 0.3,
        ease: "power2.inOut",
        transformOrigin: "top",
      });

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  useEffect(() => {
    // Skip animation on first load (PageCurtain handles initial load)
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      prevPathname.current = pathname;
      return;
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      prevPathname.current = pathname;
      return;
    }

    // Only trigger if pathname actually changed
    if (pathname !== prevPathname.current) {
      prevPathname.current = pathname;

      // Play the transition
      if (timelineRef.current) {
        timelineRef.current.restart();
      }
    }
  }, [pathname]);

  // Check for reduced motion - don't render if user prefers reduced motion
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setShouldRender(!prefersReducedMotion);
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{
        backgroundColor: "var(--color-rose)",
        transform: "scaleY(0)",
        transformOrigin: "bottom",
      }}
    />
  );
}
