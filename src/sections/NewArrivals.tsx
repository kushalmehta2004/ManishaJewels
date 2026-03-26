"use client";

import Link from "next/link";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";

export function NewArrivals() {
  const newArrivals = products.slice(0, 6);

  return (
    <section className="py-20 md:py-32 bg-blush">
      <div className="container-luxury">
        <ScrollReveal animation="fadeUp" className="flex items-end justify-between mb-12">
          <div>
            <p className="section-label mb-4">JUST IN</p>
            <h2 className="font-serif text-display-2 text-text-dark">
              New Arrivals
            </h2>
          </div>
          <Link href="/collections" className="hidden md:block">
            <Button variant="text">View All</Button>
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {newArrivals.map((product, index) => (
            <ScrollReveal
              key={product.id}
              animation="fadeUp"
              delay={index * 0.1}
            >
              <Link href={`/collections?product=${product.id}`}>
                <ProductCard product={product} index={index} />
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/collections">
            <Button variant="text">View All</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
