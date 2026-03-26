"use client";


import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { Play } from "lucide-react";

export function MondayWithManisha() {
  return (
    <section className="py-20 md:py-32 bg-rose">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <ScrollReveal animation="fadeUp">
              <p className="section-label mb-6 text-gold">MONDAY WITH MANISHA</p>
            </ScrollReveal>

            <SplitTextReveal
              as="blockquote"
              className="font-serif italic text-2xl md:text-4xl text-blush leading-relaxed mb-8"
            >
              Every piece tells a story. I design for the woman who knows her worth and wears her confidence like jewellery.
            </SplitTextReveal>

            <ScrollReveal animation="fadeUp" delay={0.3}>
              <p className="text-body text-gold-light mb-8">
                Join me every Monday as I share styling tips, behind-the-scenes glimpses, and the inspiration behind our collections.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fadeUp" delay={0.4}>
              <Link
                href="https://instagram.com/manishajewels"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button 
                  variant="ghost" 
                  className="border-blush text-blush hover:bg-blush hover:text-rose-dark"
                >
                  Follow Along on Instagram
                </Button>
              </Link>
            </ScrollReveal>
          </div>

          {/* Right Content - Video Placeholder */}
          <ScrollReveal animation="fadeUp" delay={0.2}>
            <div className="flex flex-col items-center">
              {/* Video Container - 9:16 Aspect Ratio */}
              <div className="relative w-full max-w-[280px] aspect-[9/16] rounded-luxury overflow-hidden bg-gradient-to-br from-rose-dark to-rose border border-gold/30 shadow-2xl">
                {/* Placeholder Image/Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-dark via-rose to-rose-dark">
                  {/* Decorative pattern overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-gold blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-gold-light blur-2xl" />
                  </div>
                </div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-blush/20 backdrop-blur-sm flex items-center justify-center border border-blush/40 transition-transform duration-300 hover:scale-110 cursor-pointer">
                    <Play className="w-6 h-6 text-blush fill-blush ml-1" />
                  </div>
                </div>
                
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-rose-dark/90 to-transparent">
                  <p className="text-micro text-gold-light text-center">
                    Latest from @manishajewels
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
