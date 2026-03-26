"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function CategoryGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cardsContainer = cardsRef.current;
    if (!section || !header || !cardsContainer) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(header, { opacity: 1 });
      gsap.set(cardsContainer.children, { opacity: 1 });
      return;
    }

    const triggers: ScrollTrigger[] = [];

    // Header animation
    const headerTween = gsap.fromTo(
      header,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: header,
          start: "top 85%",
          once: true,
          onEnter: (self) => triggers.push(self),
        },
      }
    );

    // Cards stagger animation
    const cards = cardsContainer.querySelectorAll(".category-card");
    const cardsTween = gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardsContainer,
          start: "top 75%",
          once: true,
          onEnter: (self) => triggers.push(self),
        },
      }
    );

    return () => {
      headerTween.kill();
      cardsTween.kill();
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-blush">
      <div className="container-luxury">
        <div
          ref={headerRef}
          className="text-center mb-12 md:mb-16 opacity-0"
        >
          <p className="section-label mb-4">SHOP BY CATEGORY</p>
          <h2 className="font-serif text-display-2 text-text-dark">
            Find Your Perfect Piece
          </h2>
        </div>

        {/* Desktop/Tablet Grid - 4 cols on lg, 2 cols on md */}
        <div
          ref={cardsRef}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/collections?category=${category.id}`}
              className="category-card group relative aspect-[4/5] overflow-hidden rounded-luxury opacity-0"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-rose-dark/80 via-rose-dark/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="font-serif text-xl md:text-2xl text-blush mb-1">
                  {category.name}
                </h3>
                <p className="text-micro text-gold-light opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {category.description}
                </p>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border-[0.5px] border-transparent rounded-luxury transition-colors duration-300 group-hover:border-gold-light" />
            </Link>
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/collections?category=${category.id}`}
                className={cn(
                  "category-card group relative aspect-[4/5] min-w-[280px] flex-shrink-0 overflow-hidden rounded-luxury snap-start opacity-0"
                )}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="280px"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-dark/80 via-rose-dark/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-serif text-xl text-blush mb-1">
                    {category.name}
                  </h3>
                  <p className="text-micro text-gold-light opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {category.description}
                  </p>
                </div>

                {/* Hover Border */}
                <div className="absolute inset-0 border-[0.5px] border-transparent rounded-luxury transition-colors duration-300 group-hover:border-gold-light" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
