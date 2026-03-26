"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringProduct, setIsHoveringProduct] = useState(false);
  const [isHoveringLink, setIsHoveringLink] = useState(false);

  // Mouse position refs for lerp calculation
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);

  // Lerp factor for smooth following (0.15 = 80ms lag feel)
  const lerpFactor = 0.15;

  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
  };

  const animate = useCallback(() => {
    if (!cursorRef.current) return;

    // Smooth interpolation towards mouse position
    cursorPos.current.x = lerp(cursorPos.current.x, mousePos.current.x, lerpFactor);
    cursorPos.current.y = lerp(cursorPos.current.y, mousePos.current.y, lerpFactor);

    cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`;

    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Check for touch device
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice) {
      return;
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    setIsVisible(true);

    // Add cursor-none to body
    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Check for data-cursor="view"
      if (
        target.hasAttribute("data-cursor") &&
        target.getAttribute("data-cursor") === "view"
      ) {
        setIsHoveringProduct(true);
      }

      // Check for links and buttons
      const tagName = target.tagName.toLowerCase();
      const isClickable =
        tagName === "a" ||
        tagName === "button" ||
        target.closest("a") ||
        target.closest("button");

      if (isClickable) {
        setIsHoveringLink(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Check for data-cursor="view"
      if (
        target.hasAttribute("data-cursor") &&
        target.getAttribute("data-cursor") === "view"
      ) {
        setIsHoveringProduct(false);
      }

      // Check for links and buttons
      const tagName = target.tagName.toLowerCase();
      const isClickable =
        tagName === "a" ||
        tagName === "button" ||
        target.closest("a") ||
        target.closest("button");

      if (isClickable) {
        setIsHoveringLink(false);
      }
    };

    // Start animation loop
    rafId.current = requestAnimationFrame(animate);

    // Add event listeners
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    // Cleanup
    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.body.style.cursor = "";
    };
  }, [animate]);

  if (!isVisible) return null;

  // Calculate cursor size and styles based on state
  const baseSize = 12;
  const expandedSize = 48;
  const currentSize = isHoveringProduct ? expandedSize : baseSize;
  const scale = isHoveringLink && !isHoveringProduct ? 1.5 : 1;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center"
      style={{
        width: currentSize,
        height: currentSize,
        marginLeft: -currentSize / 2,
        marginTop: -currentSize / 2,
        willChange: "transform",
      }}
    >
      <div
        className="w-full h-full rounded-full flex items-center justify-center transition-all duration-300 ease-out"
        style={{
          backgroundColor: "var(--color-rose)",
          transform: `scale(${scale})`,
          mixBlendMode: isHoveringProduct ? "difference" : "normal",
        }}
      >
        {isHoveringProduct && (
          <span
            ref={cursorTextRef}
            className="text-white text-[10px] font-normal uppercase tracking-wider"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            View
          </span>
        )}
      </div>
    </div>
  );
}
