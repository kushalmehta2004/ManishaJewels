"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Truck, ChevronRight } from "lucide-react";
import { products } from "@/lib/data";
import { cn, formatPrice, slugify } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { ProductCard } from "@/components/ui/ProductCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useWishlist } from "@/hooks/useWishlist";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

const metalOptions = [
  { id: "22k-gold", label: "22K Gold", available: true },
  { id: "18k-gold", label: "18K Gold", available: true },
  { id: "rose-gold", label: "Rose Gold", available: true },
  { id: "white-gold", label: "White Gold", available: false },
];

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = params;
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState("18k-gold");
  const { isWishlisted, toggle } = useWishlist();
  const [cartState, setCartState] = useState<"idle" | "adding" | "added">("idle");
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  // Find product by slug
  const product = useMemo(() => {
    return products.find((p) => slugify(p.name) === slug);
  }, [slug]);

  // Get related products (same category, excluding current)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  // Get product images
  const images = useMemo(() => {
    if (!product) return [];
    return product.images || [product.image];
  }, [product]);

  const handleAddToCart = () => {
    if (cartState !== "idle") return;
    setCartState("adding");
    setTimeout(() => {
      setCartState("added");
      setTimeout(() => {
        setCartState("idle");
      }, 2000);
    }, 150);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  // 404 state
  if (!product) {
    return (
      <div className="min-h-screen bg-blush flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-serif text-display-2 text-text-dark mb-4">
            Product Not Found
          </h1>
          <p className="text-body text-text-mid mb-8">
            The product you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link
            href="/collections"
            className="inline-flex items-center justify-center px-8 py-4 bg-rose text-gold-light text-[11px] font-normal uppercase tracking-[0.12em] rounded-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
          >
            Browse Collections
          </Link>
        </div>
      </div>
    );
  }

  // Prepare accordion items
  const accordionItems = [
    {
      id: "description",
      title: "Description",
      content: <p className="text-body text-text-mid">{product.description}</p>,
    },
    {
      id: "materials",
      title: "Materials & Certifications",
      content: (
        <div className="space-y-2">
          <p className="text-body text-text-mid">
            {product.materials || "Crafted with premium materials."}
          </p>
          <p className="text-body text-text-mid">
            All our jewellery comes with BIS Hallmark certification and authenticity guarantee.
          </p>
        </div>
      ),
    },
    {
      id: "care",
      title: "Care Instructions",
      content: <p className="text-body text-text-mid">{product.care || "Handle with care. Store in a dry place."}</p>,
    },
    {
      id: "shipping",
      title: "Shipping & Returns",
      content: (
        <div className="space-y-2">
          <p className="text-body text-text-mid">
            {product.shipping || "Free shipping across India. Delivered in 5-7 business days."}
          </p>
          <p className="text-body text-text-mid">
            Easy 15-day returns. Items must be in original condition with all packaging.
          </p>
        </div>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-blush">
      {/* Breadcrumb - Desktop */}
      <div className="hidden lg:block pt-8 pb-4 border-b-[0.5px] border-petal-mid">
        <div className="container-luxury">
          <nav className="flex items-center gap-2 text-[10px] font-sans uppercase tracking-[0.15em] text-text-light">
            <Link href="/" className="hover:text-rose transition-colors duration-300">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/collections" className="hover:text-rose transition-colors duration-300">
              Collections
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              href={`/collections?category=${slugify(product.category)}`}
              className="hover:text-rose transition-colors duration-300"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-text-dark">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="py-8 lg:py-12">
        <div className="container-luxury">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12">
            {/* Image Gallery - Left 60% */}
            <div className="w-full lg:w-[60%]">
              {/* Mobile: Horizontal scroll gallery */}
              <div className="lg:hidden relative">
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4">
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 w-full snap-center"
                    >
                      <div className="relative aspect-4-5 rounded-luxury overflow-hidden">
                        <Image
                          src={image}
                          alt={`${product.name} - View ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="100vw"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Mobile image indicators */}
                <div className="flex justify-center gap-2 mt-4">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all duration-300",
                        selectedImage === index ? "bg-rose w-6" : "bg-petal-mid"
                      )}
                      aria-label={`View image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Desktop: Sticky main image with thumbnails */}
              <div className="hidden lg:block">
                <div className="sticky top-24">
                  {/* Main Image with Zoom */}
                  <div
                    className="relative aspect-4-5 rounded-luxury overflow-hidden bg-petal cursor-zoom-in"
                    onMouseEnter={() => setIsZoomed(true)}
                    onMouseLeave={() => setIsZoomed(false)}
                    onMouseMove={handleMouseMove}
                  >
                    <Image
                      src={images[selectedImage]}
                      alt={product.name}
                      fill
                      className={cn(
                        "object-cover transition-transform duration-500 ease-out",
                        isZoomed && "scale-[1.8]"
                      )}
                      style={
                        isZoomed
                          ? {
                              transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                            }
                          : undefined
                      }
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      priority
                    />
                  </div>

                  {/* Thumbnail Row */}
                  <div className="flex gap-3 mt-4">
                    {images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={cn(
                          "relative w-20 h-24 rounded-luxury overflow-hidden transition-all duration-300",
                          selectedImage === index
                            ? "ring-2 ring-rose ring-offset-2 ring-offset-blush"
                            : "opacity-70 hover:opacity-100"
                        )}
                        aria-label={`View image ${index + 1}`}
                      >
                        <Image
                          src={image}
                          alt={`${product.name} thumbnail ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Info - Right 40% */}
            <div className="w-full lg:w-[40%]">
              {/* Mobile Breadcrumb */}
              <div className="lg:hidden mb-4">
                <nav className="flex items-center gap-1 text-[10px] font-sans uppercase tracking-[0.15em] text-text-light flex-wrap">
                  <Link href="/" className="hover:text-rose transition-colors duration-300">
                    Home
                  </Link>
                  <ChevronRight className="w-3 h-3" />
                  <Link href="/collections" className="hover:text-rose transition-colors duration-300">
                    Collections
                  </Link>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-text-dark truncate">{product.name}</span>
                </nav>
              </div>

              {/* Badge Row */}
              <div className="flex items-center gap-2 mb-4">
                {product.badge && (
                  <Badge
                    variant={product.badge.toLowerCase() as "new" | "bestseller" | "limited"}
                  >
                    {product.badge}
                  </Badge>
                )}
                {!product.inStock && (
                  <Badge variant="default">Out of Stock</Badge>
                )}
              </div>

              {/* Product Name */}
              <h1 className="font-serif text-[32px] text-text-dark leading-tight mb-4">
                {product.name}
              </h1>

              {/* Price */}
              <p className="font-serif text-[28px] text-gold mb-4">
                {formatPrice(product.price)}
              </p>

              {/* Weight & Metal Info */}
              <p className="text-[11px] font-sans text-text-light uppercase tracking-[0.1em] mb-6">
                {product.weight} · {product.metal}
              </p>

              {/* Metal Type Selector */}
              <div className="mb-6">
                <p className="text-[11px] font-sans uppercase tracking-[0.15em] text-text-mid mb-3">
                  Select Metal
                </p>
                <div className="flex flex-wrap gap-2">
                  {metalOptions.map((metal) => (
                    <button
                      key={metal.id}
                      onClick={() => metal.available && setSelectedMetal(metal.id)}
                      disabled={!metal.available}
                      className={cn(
                        "px-4 py-2 text-[11px] font-sans uppercase tracking-[0.1em] rounded-sm transition-all duration-300",
                        selectedMetal === metal.id
                          ? "bg-rose text-gold-light"
                          : "bg-transparent border-[0.5px] border-petal-mid text-text-mid hover:border-rose",
                        !metal.available && "opacity-40 cursor-not-allowed line-through"
                      )}
                    >
                      {metal.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart & Wishlist */}
              <div className="flex gap-3 mb-6">
                <button
                  onClick={handleAddToCart}
                  disabled={cartState !== "idle" || !product.inStock}
                  className={cn(
                    "flex-1 py-4 text-[11px] font-sans font-normal uppercase tracking-[0.12em] rounded-sm transition-all duration-300",
                    cartState === "added"
                      ? "bg-green-600 text-white scale-[0.96]"
                      : cartState === "adding"
                      ? "bg-rose text-gold-light scale-[0.96]"
                      : "bg-rose text-gold-light hover:scale-[1.02] hover:shadow-lg",
                    (!product.inStock || cartState !== "idle") && "disabled:opacity-40 disabled:cursor-not-allowed"
                  )}
                >
                  {cartState === "added"
                    ? "Added ✓"
                    : cartState === "adding"
                    ? "Adding..."
                    : !product.inStock
                    ? "Out of Stock"
                    : "Add to Cart"}
                </button>
                <button
                  onClick={() => product && toggle(product.id)}
                  className={cn(
                    "w-14 h-14 flex items-center justify-center rounded-sm border-[0.5px] transition-all duration-300",
                    product && isWishlisted(product.id)
                      ? "bg-rose border-rose"
                      : "bg-transparent border-petal-mid hover:border-rose"
                  )}
                  aria-label={product && isWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart
                    className={cn(
                      "w-5 h-5 transition-colors duration-300",
                      product && isWishlisted(product.id) ? "fill-gold-light text-gold-light" : "text-rose"
                    )}
                  />
                </button>
              </div>

              {/* Delivery Estimate */}
              <div className="flex items-center gap-2 mb-8">
                <Truck className="w-4 h-4 text-text-light" />
                <p className="text-[12px] font-sans text-text-mid">
                  Estimated delivery: 5-7 business days
                </p>
              </div>

              {/* Details Accordion */}
              <Accordion items={accordionItems} className="border-t-[0.5px] border-petal-mid" />
            </div>
          </div>
        </div>
      </section>

      {/* You May Also Love Section */}
      {relatedProducts.length > 0 && (
        <section className="py-16 lg:py-24 border-t-[0.5px] border-petal-mid">
          <div className="container-luxury">
            <ScrollReveal animation="fadeUp">
              <h2 className="font-serif text-[36px] text-text-dark text-center mb-12">
                You May Also Love
              </h2>
            </ScrollReveal>

            <ScrollReveal animation="fadeUp" delay={0.2}>
              <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 lg:mx-0 lg:px-0">
                {relatedProducts.map((relatedProduct, index) => (
                  <div
                    key={relatedProduct.id}
                    className="flex-shrink-0 w-[280px] lg:w-[calc(25%-18px)]"
                  >
                    <Link href={`/products/${slugify(relatedProduct.name)}`}>
                      <ProductCard product={relatedProduct} index={index} />
                    </Link>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}
    </main>
  );
}
