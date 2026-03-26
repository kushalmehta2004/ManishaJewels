"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";

import { Button } from "@/components/ui/Button";
import { useIsMobile } from "@/hooks/useMediaQuery";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subLabelRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.8 });

      // Headline animation - fades in at 700ms
      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      // Sub-label animation - appears 200ms after headline
      tl.fromTo(
        subLabelRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.2"
      );

      // CTA buttons animation - staggering 200ms apart
      tl.fromTo(
        ctaRef.current?.children || [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.2, ease: "power3.out" },
        "-=0.3"
      );

      // Scroll indicator animation
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        "-=0.2"
      );

      // Continuous scroll indicator pulse animation
      const scrollLine = scrollIndicatorRef.current?.querySelector(".scroll-line");
      if (scrollLine) {
        gsap.to(scrollLine, {
          y: 12,
          opacity: 0.3,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background - Video for desktop, Image for mobile */}
      <div className="absolute inset-0 bg-rose">
        {!isMobile && (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            poster="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&h=1080&fit=crop"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-woman-modeling-with-gold-jewelry-39811-large.mp4"
              type="video/mp4"
            />
          </video>
        )}
        {isMobile && (
          <Image
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&h=1080&fit=crop"
            alt="Luxury jewellery"
            fill
            className="object-cover opacity-40"
            priority
          />
        )}
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Grain Overlay */}
      <div className="grain-overlay absolute inset-0 pointer-events-none z-[1]" />

      {/* Content */}
      <div className="relative z-10 container-luxury text-center py-32">
        {/* Sub-label above headline */}
        <p
          ref={subLabelRef}
          className="font-sans text-[11px] font-normal uppercase tracking-[0.25em] text-gold mb-6 opacity-0"
        >
          Fine Craftsmanship · Forever Pieces
        </p>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-serif italic text-display-1 text-blush max-w-4xl mx-auto mb-8 opacity-0"
        >
          Romantic Luxury for the Modern Indian Woman
        </h1>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/collections">
            <Button variant="primary" size="lg">
              Explore Collection
            </Button>
          </Link>
          <Link href="/bridal">
            <Button
              variant="ghost"
              size="lg"
              className="border-white/80 text-white hover:bg-white/10 hover:text-white hover:border-white"
            >
              Bridal Edit
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator - Animated gold line */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="font-sans text-[10px] font-normal uppercase tracking-[0.2em] text-gold">
            Scroll
          </span>
          <div className="scroll-line w-[1px] h-8 bg-gold" />
        </div>
      </div>
    </section>
  );
}
