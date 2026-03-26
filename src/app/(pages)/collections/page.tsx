"use client";

import { useState, useMemo } from "react";
import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Footer } from "@/sections/Footer";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const metalTypes = ["18K Gold", "22K Gold", "Rose Gold", "White Gold"];
const priceRanges = [
  { label: "Under ₹10,000", min: 0, max: 10000 },
  { label: "₹10,000 - ₹25,000", min: 10000, max: 25000 },
  { label: "₹25,000 - ₹50,000", min: 25000, max: 50000 },
  { label: "Above ₹50,000", min: 50000, max: Infinity },
];

export default function CollectionsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMetals, setSelectedMetals] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<{
    min: number;
    max: number;
  } | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "price-low" | "price-high">(
    "newest"
  );

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category.toLowerCase())
      );
    }

    if (selectedMetals.length > 0) {
      filtered = filtered.filter((p) =>
        selectedMetals.some((m) =>
          p.metal.toLowerCase().includes(m.toLowerCase())
        )
      );
    }

    if (selectedPriceRange) {
      filtered = filtered.filter(
        (p) =>
          p.price >= selectedPriceRange.min &&
          p.price <= selectedPriceRange.max
      );
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      default:
        // Keep original order (newest first)
        break;
    }

    return filtered;
  }, [selectedCategories, selectedMetals, selectedPriceRange, sortBy]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleMetal = (metal: string) => {
    setSelectedMetals((prev) =>
      prev.includes(metal)
        ? prev.filter((m) => m !== metal)
        : [...prev, metal]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedMetals([]);
    setSelectedPriceRange(null);
  };

  const activeFiltersCount =
    selectedCategories.length +
    selectedMetals.length +
    (selectedPriceRange ? 1 : 0);

  return (
    <>
      <div className="pt-24 pb-12 md:pt-32 md:pb-16 bg-blush">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp">
            <h1 className="font-serif text-display-2 text-text-dark mb-4">
              All Collections
            </h1>
            <p className="text-body text-text-mid max-w-2xl">
              Discover our curated collection of handcrafted jewellery, designed
              for the modern Indian woman who appreciates timeless elegance.
            </p>
          </ScrollReveal>
        </div>
      </div>

      <div className="pb-20 md:pb-32 bg-blush">
        <div className="container-luxury">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden flex items-center justify-between mb-4">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="flex items-center gap-2 px-4 py-2 border border-petal-mid rounded-luxury text-text-dark"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="text-label">Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="w-5 h-5 flex items-center justify-center bg-rose text-blush text-[10px] rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="appearance-none px-4 py-2 pr-10 border border-petal-mid rounded-luxury bg-transparent text-text-dark text-sm focus:outline-none focus:border-gold"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light pointer-events-none" />
              </div>
            </div>

            {/* Sidebar Filters */}
            <aside
              className={cn(
                "lg:w-64 flex-shrink-0",
                "fixed lg:static inset-0 z-50 bg-blush lg:bg-transparent",
                "transition-transform duration-300 lg:transform-none",
                isMobileFilterOpen ? "translate-x-0" : "-translate-x-full"
              )}
            >
              <div className="h-full overflow-auto p-6 lg:p-0">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-6 lg:hidden">
                  <h2 className="font-serif text-xl text-text-dark">Filters</h2>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="p-2"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="mb-6 text-label text-rose hover:underline"
                  >
                    Clear all ({activeFiltersCount})
                  </button>
                )}

                {/* Categories */}
                <div className="mb-8">
                  <h3 className="text-label text-text-dark mb-4">Categories</h3>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <label
                        key={category.id}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => toggleCategory(category.id)}
                          className="w-4 h-4 border-petal-mid rounded text-rose focus:ring-rose"
                        />
                        <span className="text-sm text-text-mid group-hover:text-rose transition-colors">
                          {category.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Metal Type */}
                <div className="mb-8">
                  <h3 className="text-label text-text-dark mb-4">Metal Type</h3>
                  <div className="space-y-3">
                    {metalTypes.map((metal) => (
                      <label
                        key={metal}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedMetals.includes(metal)}
                          onChange={() => toggleMetal(metal)}
                          className="w-4 h-4 border-petal-mid rounded text-rose focus:ring-rose"
                        />
                        <span className="text-sm text-text-mid group-hover:text-rose transition-colors">
                          {metal}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-8">
                  <h3 className="text-label text-text-dark mb-4">Price Range</h3>
                  <div className="space-y-3">
                    {priceRanges.map((range) => (
                      <label
                        key={range.label}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="radio"
                          name="price"
                          checked={
                            selectedPriceRange?.min === range.min &&
                            selectedPriceRange?.max === range.max
                          }
                          onChange={() => setSelectedPriceRange(range)}
                          className="w-4 h-4 border-petal-mid text-rose focus:ring-rose"
                        />
                        <span className="text-sm text-text-mid group-hover:text-rose transition-colors">
                          {range.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mobile Apply Button */}
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full btn-primary lg:hidden"
                >
                  Apply Filters
                </button>
              </div>
            </aside>

            {/* Overlay for mobile */}
            {isMobileFilterOpen && (
              <div
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setIsMobileFilterOpen(false)}
              />
            )}

            {/* Product Grid */}
            <div className="flex-1">
              {/* Desktop Sort */}
              <div className="hidden lg:flex items-center justify-between mb-6">
                <p className="text-sm text-text-light">
                  Showing {filteredProducts.length} products
                </p>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as typeof sortBy)
                    }
                    className="appearance-none px-4 py-2 pr-10 border border-petal-mid rounded-luxury bg-transparent text-text-dark text-sm focus:outline-none focus:border-gold"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light pointer-events-none" />
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <ScrollReveal
                      key={product.id}
                      animation="fadeUp"
                      delay={index * 0.05}
                    >
                      <ProductCard product={product} index={index} />
                    </ScrollReveal>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="font-serif text-xl text-text-dark mb-4">
                    No products found
                  </p>
                  <p className="text-text-mid mb-6">
                    Try adjusting your filters to see more results.
                  </p>
                  <button onClick={clearFilters} className="btn-primary">
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
