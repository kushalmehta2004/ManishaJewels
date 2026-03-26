"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/sections/Footer";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const bridalPanels = [
  {
    id: 1,
    title: "The Bridal Collection",
    subtitle: "For Your Special Day",
    description:
      "Exquisite pieces designed to make your wedding day unforgettable. Each creation tells a story of love and commitment.",
    image:
      "https://images.unsplash.com/photo-1602751584552-8ba420552259?w=1920&h=1080&fit=crop",
    cta: "Explore Collection",
  },
  {
    id: 2,
    title: "Heritage Kundan",
    subtitle: "Timeless Tradition",
    description:
      "Authentic Kundan work crafted by master artisans, bringing centuries of tradition to your bridal ensemble.",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&h=1080&fit=crop",
    cta: "View Kundan Sets",
  },
  {
    id: 3,
    title: "Modern Minimalist",
    subtitle: "Contemporary Elegance",
    description:
      "Clean lines and subtle sophistication for the modern bride who believes less is more.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop",
    cta: "Discover Modern",
  },
  {
    id: 4,
    title: "Book a Consultation",
    subtitle: "Personalized Service",
    description:
      "Let us help you find the perfect pieces for your special day with a one-on-one consultation.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&h=1080&fit=crop",
    cta: "Schedule Now",
    isCta: true,
  },
];

export default function BridalPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const panels = panelsRef.current;
    if (!container || !panels) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const panelElements = panels.querySelectorAll(".bridal-panel");
    const totalPanels = panelElements.length;

    const tween = gsap.to(panels, {
      xPercent: -100 * (totalPanels - 1),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,
        snap: 1 / (totalPanels - 1),
        end: () => "+=" + panels.offsetWidth,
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
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-blush">
        <div className="container-luxury text-center">
          <ScrollReveal animation="fadeUp">
            <p className="section-label mb-4">BRIDAL</p>
            <h1 className="font-serif italic text-display-1 text-text-dark mb-6">
              For Your Forever
            </h1>
            <p className="text-body text-text-mid max-w-2xl mx-auto">
              Every bride deserves jewellery as unique as her love story.
              Discover our curated bridal collections, from traditional
              heirlooms to contemporary masterpieces.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Horizontal Scroll Section */}
      <div ref={containerRef} className="relative bg-rose-dark overflow-hidden">
        <div
          ref={panelsRef}
          className="flex h-screen"
          style={{ width: `${bridalPanels.length * 100}vw` }}
        >
          {bridalPanels.map((panel, index) => (
            <div
              key={panel.id}
              className="bridal-panel w-screen h-screen flex-shrink-0 relative"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={panel.image}
                  alt={panel.title}
                  fill
                  className="object-cover opacity-40"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-rose-dark/80 via-rose-dark/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="container-luxury">
                  <div className="max-w-xl">
                    <p className="section-label mb-4">{panel.subtitle}</p>
                    <h2 className="font-serif text-4xl md:text-6xl text-blush mb-6">
                      {panel.title}
                    </h2>
                    <p className="text-body text-gold-light mb-8">
                      {panel.description}
                    </p>
                    <Link
                      href={panel.isCta ? "/contact" : "/collections"}
                    >
                      <Button
                        variant={panel.isCta ? "primary" : "ghost"}
                        size="lg"
                        className={
                          !panel.isCta
                            ? "border-blush text-blush hover:bg-blush hover:text-rose-dark"
                            : ""
                        }
                      >
                        {panel.cta}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Panel Number */}
              <div className="absolute bottom-8 right-8 text-blush/30 font-serif text-8xl">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-blush/70 text-micro tracking-[0.2em] z-20">
          SCROLL TO EXPLORE
        </div>
      </div>

      {/* Featured Sets */}
      <section className="py-20 md:py-32 bg-blush">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="text-center mb-16">
            <p className="section-label mb-4">FEATURED</p>
            <h2 className="font-serif text-display-2 text-text-dark">
              Complete Bridal Sets
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "The Royal Set",
                price: "₹2,50,000",
                image:
                  "https://images.unsplash.com/photo-1602751584552-8ba420552259?w=600&h=800&fit=crop",
              },
              {
                title: "The Classic Set",
                price: "₹1,85,000",
                image:
                  "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&h=800&fit=crop",
              },
              {
                title: "The Modern Set",
                price: "₹1,45,000",
                image:
                  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop",
              },
            ].map((set, index) => (
              <ScrollReveal key={set.title} animation="fadeUp" delay={index * 0.1}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-luxury mb-4">
                    <Image
                      src={set.image}
                      alt={set.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-rose-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <Button variant="primary" className="w-full">
                        View Details
                      </Button>
                    </div>
                  </div>
                  <h3 className="font-serif text-xl text-text-dark">
                    {set.title}
                  </h3>
                  <p className="font-serif text-lg text-gold">{set.price}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
