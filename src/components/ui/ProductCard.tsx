"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Check } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { Product } from "@/types";
import { Badge } from "./Badge";
import { useWishlist } from "@/hooks/useWishlist";

interface ProductCardProps {
  product: Product;
  className?: string;
  index?: number;
}

export function ProductCard({ product, className, index = 0 }: ProductCardProps) {
  const { isWishlisted, toggle } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div
      className={cn(
        "group relative bg-blush border-[0.5px] border-petal-mid rounded-luxury overflow-hidden",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-[6px] hover:border-gold-light hover:shadow-[0_16px_40px_rgba(125,26,53,0.10)]",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image Container */}
      <div
        className="relative aspect-[4/5] overflow-hidden"
        data-cursor="view"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={cn(
            "object-cover transition-transform duration-500 ease-out",
            isHovered && "scale-[1.06]"
          )}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge
              variant={
                product.badge.toLowerCase() as "new" | "bestseller" | "limited"
              }
            >
              {product.badge}
            </Badge>
          </div>
        )}

        {/* Quick Add Button */}
        <button
          onClick={handleQuickAdd}
          className={cn(
            "absolute bottom-0 left-0 right-0 py-3 px-4",
            "bg-rose text-gold-light text-[10px] font-normal uppercase tracking-[0.15em] font-sans",
            "transition-all duration-300 ease-out",
            "translate-y-full opacity-0",
            "group-hover:translate-y-0 group-hover:opacity-100",
            "hover:bg-rose-dark"
          )}
        >
          {isAdded ? (
            <span className="flex items-center justify-center gap-1">
              <Check className="w-3 h-3" /> Added
            </span>
          ) : (
            "Quick Add"
          )}
        </button>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={cn(
            "absolute top-3 right-3 w-11 h-11 flex items-center justify-center z-10",
            "bg-blush/90 backdrop-blur-sm rounded-full",
            "transition-all duration-300",
            "opacity-100",
            "hover:scale-[1.3] hover:animate-pulse",
            isWishlisted(product.id) && "opacity-100"
          )}
          aria-label={isWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-all duration-300",
              isWishlisted(product.id)
                ? "fill-rose text-rose scale-110"
                : "text-text-dark scale-100"
            )}
            style={{
              transitionTimingFunction: isWishlisted(product.id)
                ? "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
                : "ease-out"
            }}
          />
        </button>

        {/* Quick View Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-rose/20 flex items-center justify-center",
            "transition-opacity duration-300 pointer-events-none",
            isHovered ? "opacity-100" : "opacity-0"
          )}
        >
          <span className="px-4 py-2 bg-blush text-rose text-micro rounded-luxury">
            View
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-[0.15em] text-text-light mb-1 font-sans">
          {product.category}
        </p>
        <h3 className="font-serif text-[20px] text-text-dark mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="font-serif text-[22px] text-gold">{formatPrice(product.price)}</p>
        <p className="text-[10px] uppercase tracking-[0.15em] text-text-light mt-1 font-sans">
          {product.metal}
        </p>
      </div>
    </div>
  );
}
