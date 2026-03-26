"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { Footer } from "@/sections/Footer";

const milestones = [
  {
    year: "2018",
    title: "The Beginning",
    description:
      "Manisha Jewels was born from a passion for creating meaningful jewellery that celebrates modern Indian women.",
  },
  {
    year: "2019",
    title: "First Collection",
    description:
      "Launched our debut 'Celestia' collection, featuring 12 unique pieces that sold out within weeks.",
  },
  {
    year: "2021",
    title: "Expanding Horizons",
    description:
      "Opened our flagship studio in Mumbai and introduced the bridal collection.",
  },
  {
    year: "2023",
    title: "Recognition",
    description:
      "Featured in Vogue India and awarded 'Emerging Designer of the Year' at the Indian Jewellery Awards.",
  },
  {
    year: "2024",
    title: "Today",
    description:
      "Continuing to craft beautiful pieces while staying true to our values of quality, sustainability, and personal connection.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-blush">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal animation="fadeUp">
              <p className="section-label mb-6">OUR STORY</p>
              <h1 className="font-serif italic text-display-1 text-text-dark mb-8">
                Crafting Dreams into Gold
              </h1>
              <p className="text-body text-text-mid mb-6">
                Manisha Jewels was founded with a simple belief: every piece of
                jewellery should tell a story. Not just any story, but your
                story — of love, ambition, heritage, and dreams.
              </p>
              <p className="text-body text-text-mid">
                What started as a small studio in Mumbai has grown into a
                beloved brand, but our core remains unchanged. We still design
                each piece with the same care, craft each detail with the same
                precision, and connect with each customer as if they were
                family.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="clipReveal" delay={0.2}>
              <div className="relative aspect-[4/5] rounded-luxury overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&h=1000&fit=crop"
                  alt="Manisha - Founder"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 md:py-32 bg-rose">
        <div className="container-luxury">
          <ScrollReveal animation="scaleUp" className="max-w-4xl mx-auto text-center">
            <SplitTextReveal
              as="blockquote"
              className="font-serif italic text-2xl md:text-4xl lg:text-5xl text-blush leading-relaxed"
            >
              I believe jewellery is not just an accessory. It is a form of
              self-expression, a keeper of memories, and a celebration of who
              you are.
            </SplitTextReveal>
            <div className="mt-8">
              <p className="font-serif text-xl text-gold-light">— Manisha</p>
              <p className="text-micro text-gold mt-2">Founder & Designer</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32 bg-blush">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="text-center mb-16">
            <p className="section-label mb-4">OUR VALUES</p>
            <h2 className="font-serif text-display-2 text-text-dark">
              What We Stand For
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Craftsmanship",
                description:
                  "Every piece is handcrafted by skilled artisans who have honed their craft over generations. We never compromise on quality.",
              },
              {
                title: "Sustainability",
                description:
                  "We use ethically sourced materials and sustainable practices. Beauty should never come at the cost of our planet.",
              },
              {
                title: "Personal Connection",
                description:
                  "Jewellery is deeply personal. We take the time to understand your story and help you find pieces that resonate.",
              },
            ].map((value, index) => (
              <ScrollReveal
                key={value.title}
                animation="fadeUp"
                delay={index * 0.1}
              >
                <div className="text-center p-8 bg-petal/30 rounded-luxury">
                  <h3 className="font-serif text-2xl text-text-dark mb-4">
                    {value.title}
                  </h3>
                  <p className="text-body text-text-mid">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32 bg-petal/20">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="text-center mb-16">
            <p className="section-label mb-4">JOURNEY</p>
            <h2 className="font-serif text-display-2 text-text-dark">
              Our Timeline
            </h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <ScrollReveal
                key={milestone.year}
                animation="fadeUp"
                delay={index * 0.1}
              >
                <div className="flex gap-8 mb-12 last:mb-0">
                  <div className="flex-shrink-0 w-20 text-right">
                    <span className="font-serif text-2xl text-rose">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="flex-shrink-0 relative">
                    <div className="w-3 h-3 rounded-full bg-gold mt-2" />
                    {index < milestones.length - 1 && (
                      <div className="absolute top-5 left-1.5 w-px h-full bg-petal-mid -translate-x-1/2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="font-serif text-xl text-text-dark mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-body text-text-mid">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Image */}
      <section className="h-[60vh] relative">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&h=1080&fit=crop"
          alt="Manisha Jewels Studio"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-rose-dark/30" />
      </section>

      <Footer />
    </>
  );
}
