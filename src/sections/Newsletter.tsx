"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { trustBadges } from "@/lib/data";
import { Truck, HandHeart, Award, RotateCcw } from "lucide-react";

const icons = [Truck, HandHeart, Award, RotateCcw];

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    } else {
      setStatus("error");
    }
  };

  return (
    <section className="py-20 md:py-32 bg-rose">
      <div className="container-luxury">
        <ScrollReveal animation="fadeUp" className="max-w-2xl mx-auto text-center mb-16">
          <p className="section-label mb-4">STAY CONNECTED</p>
          <h2 className="font-serif text-display-2 text-blush mb-6">
            Join the Inner Circle
          </h2>
          <p className="text-body text-gold-light mb-8">
            Be the first to know about new collections, exclusive offers, and styling tips from Manisha.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-blush/10 border-blush/30 text-blush placeholder:text-gold-light/70 focus:border-gold"
            />
            <Button
              type="submit"
              variant="ghost"
              className="border-gold text-gold hover:bg-gold hover:text-rose-dark whitespace-nowrap"
            >
              Subscribe
            </Button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-gold-light text-sm">
              Thank you for subscribing!
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-red-300 text-sm">
              Please enter a valid email address.
            </p>
          )}
        </ScrollReveal>

        {/* Trust Badges */}
        <ScrollReveal animation="fadeUp" delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-blush/20">
            {trustBadges.map((badge, index) => {
              const Icon = icons[index];
              return (
                <div key={badge} className="flex flex-col items-center text-center">
                  <Icon className="w-6 h-6 text-gold mb-3" strokeWidth={1.5} />
                  <span className="text-label text-blush">{badge}</span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
