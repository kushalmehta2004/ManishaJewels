"use client";

import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { Footer } from "@/sections/Footer";
import { Button } from "@/components/ui/Button";
import { Play, ArrowRight } from "lucide-react";

const videoContent = [
  {
    id: 1,
    title: "How to Layer Necklaces",
    thumbnail:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop",
    duration: "3:45",
  },
  {
    id: 2,
    title: "Caring for Your Pearls",
    thumbnail:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&h=800&fit=crop",
    duration: "2:30",
  },
  {
    id: 3,
    title: "Behind the Design Process",
    thumbnail:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=800&fit=crop",
    duration: "5:15",
  },
  {
    id: 4,
    title: "Styling for Special Occasions",
    thumbnail:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop",
    duration: "4:20",
  },
  {
    id: 5,
    title: "Understanding Gold Purity",
    thumbnail:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=800&fit=crop",
    duration: "3:00",
  },
  {
    id: 6,
    title: "Mixing Metals Like a Pro",
    thumbnail:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop",
    duration: "2:45",
  },
];

export default function MondayWithManishaPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-blush">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal animation="fadeUp">
              <p className="section-label mb-6">MONDAY WITH MANISHA</p>
            </ScrollReveal>

            <SplitTextReveal
              as="h1"
              className="font-serif italic text-display-1 text-text-dark mb-8"
            >
              Style Tips, Stories & Inspiration
            </SplitTextReveal>

            <ScrollReveal animation="fadeUp" delay={0.3}>
              <p className="text-body text-text-mid mb-8">
                Join me every Monday as I share my favourite styling tips,
                behind-the-scenes glimpses into our design process, and stories
                that inspire our collections.
              </p>
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost" className="gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" strokeWidth="2"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2"/></svg>
                  Follow on Instagram
                </Button>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 md:py-20 bg-blush">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="relative aspect-[4/3] rounded-luxury overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200&h=900&fit=crop"
                  alt="Featured post"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-micro text-gold mb-4">FEATURED</p>
                <h2 className="font-serif text-3xl md:text-4xl text-text-dark mb-4">
                  The Art of Layering: Creating Your Signature Stack
                </h2>
                <p className="text-body text-text-mid mb-6">
                  Layering jewellery is an art form. In this comprehensive
                  guide, I share my top tips for creating beautiful, cohesive
                  stacks that express your personal style. From mixing metals to
                  balancing proportions, learn how to master the layered look.
                </p>
                <Button variant="text" className="gap-2">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-20 md:py-32 bg-petal/20">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="text-center mb-12">
            <p className="section-label mb-4">WATCH</p>
            <h2 className="font-serif text-display-2 text-text-dark">
              Latest Videos
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoContent.map((video, index) => (
              <ScrollReveal
                key={video.id}
                animation="fadeUp"
                delay={index * 0.1}
              >
                <div className="group cursor-pointer">
                  <div className="relative aspect-[3/4] rounded-luxury overflow-hidden mb-4">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-rose-dark/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 rounded-full bg-blush/90 flex items-center justify-center">
                        <Play className="w-6 h-6 text-rose ml-1" fill="currentColor" />
                      </div>
                    </div>
                    {/* Duration Badge */}
                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-rose-dark/80 rounded text-blush text-[10px]">
                      {video.duration}
                    </div>
                  </div>
                  <h3 className="font-serif text-lg text-text-dark group-hover:text-rose transition-colors">
                    {video.title}
                  </h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 md:py-32 bg-blush">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="text-center mb-12">
            <p className="section-label mb-4">READ</p>
            <h2 className="font-serif text-display-2 text-text-dark">
              From the Journal
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <ScrollReveal
                key={post.id}
                animation="fadeUp"
                delay={index * 0.1}
              >
                <article className="group cursor-pointer">
                  <div className="relative aspect-[16/10] rounded-luxury overflow-hidden mb-4">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-micro text-gold">{post.category}</span>
                    <span className="w-1 h-1 rounded-full bg-petal-mid" />
                    <span className="text-micro text-text-light">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-text-dark mb-2 group-hover:text-rose transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-text-mid line-clamp-2">
                    {post.excerpt}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 md:py-32 bg-rose">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-blush mb-4">
              Never Miss a Monday
            </h2>
            <p className="text-body text-gold-light mb-8">
              Subscribe to get weekly styling tips, exclusive behind-the-scenes
              content, and early access to new collections.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-blush/10 border border-blush/30 rounded-luxury text-blush placeholder:text-gold-light/70 focus:outline-none focus:border-gold"
              />
              <Button
                variant="ghost"
                className="border-gold text-gold hover:bg-gold hover:text-rose-dark"
              >
                Subscribe
              </Button>
            </form>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
