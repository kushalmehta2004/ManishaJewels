"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Footer } from "@/sections/Footer";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/hooks/useWishlist";

export default function WishlistPage() {
  const { ids, remove, isLoaded } = useWishlist();

  const wishlistProducts = products.filter((product) =>
    ids.includes(product.id)
  );

  if (!isLoaded) {
    return (
      <>
        <div className="pt-24 pb-12 md:pt-32 md:pb-16 bg-blush min-h-[60vh]">
          <div className="container-luxury">
            <div className="animate-pulse">
              <div className="h-12 bg-petal/50 rounded w-64 mb-4" />
              <div className="h-6 bg-petal/50 rounded w-32" />
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="pt-24 pb-12 md:pt-32 md:pb-16 bg-blush min-h-[60vh]">
        <div className="container-luxury">
          {/* Header */}
          <ScrollReveal animation="fadeUp">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 md:mb-12">
              <div>
                <h1 className="font-serif text-display-2 text-text-dark mb-2">
                  My Wishlist
                </h1>
                <p className="text-body text-text-mid">
                  {wishlistProducts.length}{" "}
                  {wishlistProducts.length === 1 ? "item" : "items"} saved
                </p>
              </div>
              {wishlistProducts.length > 0 && (
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-2 text-label text-rose hover:text-rose-dark transition-colors group"
                >
                  Continue Shopping
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          </ScrollReveal>

          {/* Content */}
          {wishlistProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {wishlistProducts.map((product, index) => (
                <div key={product.id} className="relative">
                  <ScrollReveal
                    animation="fadeUp"
                    delay={index * 0.05}
                  >
                    <ProductCard product={product} index={index} />
                  </ScrollReveal>
                  {/* Remove Button Overlay */}
                  <button
                    onClick={() => remove(product.id)}
                    className={cn(
                      "absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center",
                      "bg-blush/90 backdrop-blur-sm rounded-full",
                      "transition-all duration-300",
                      "hover:scale-110 hover:bg-rose/10"
                    )}
                    aria-label="Remove from wishlist"
                  >
                    <Heart className="w-4 h-4 fill-rose text-rose" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <ScrollReveal animation="fadeUp">
              <div className="flex flex-col items-center justify-center py-20 md:py-32 text-center">
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-petal/50 mb-6">
                  <Heart className="w-10 h-10 text-rose/60" />
                </div>
                <h2
                  className="font-serif text-text-dark mb-3"
                  style={{ fontSize: "36px", lineHeight: 1.2 }}
                >
                  Your Wishlist is Empty
                </h2>
                <p className="text-body text-text-mid max-w-md mb-8">
                  Discover pieces you love and save them here. Your favorite
                  jewellery pieces are just a click away.
                </p>
                <Link href="/collections" className="btn-primary">
                  Explore Collections
                </Link>
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
