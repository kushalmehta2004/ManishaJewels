"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/data";
import { useWishlist } from "@/hooks/useWishlist";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(false);
  const { ids } = useWishlist();

  useEffect(() => {
    // Check if announcement was previously dismissed
    const isDismissed = sessionStorage.getItem("announcementDismissed");
    if (!isDismissed) {
      // Small delay for slide-down animation
      const timer = setTimeout(() => setIsAnnouncementVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isMobileMenuOpen]);

  const handleDismissAnnouncement = () => {
    setIsAnnouncementVisible(false);
    sessionStorage.setItem("announcementDismissed", "true");
  };

  return (
    <>
      {/* Announcement Bar */}
      <div
        className={cn(
          "fixed left-0 right-0 z-[60] bg-gold transition-all duration-500 ease-out",
          isAnnouncementVisible
            ? "top-0 translate-y-0"
            : "top-0 -translate-y-full"
        )}
      >
        <div className="container-luxury py-2.5 relative">
          <p className="text-center text-rose-dark text-[11px] font-normal uppercase tracking-[0.1em] font-sans pr-8">
            ✨ Free Shipping on Orders Above ₹5,000 | New Bridal Collection Now Live
          </p>
          <button
            onClick={handleDismissAnnouncement}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-rose-dark hover:text-rose-dark/70 transition-colors"
            aria-label="Dismiss announcement"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <header
        className={cn(
          "fixed left-0 right-0 z-50 transition-all duration-500",
          isAnnouncementVisible ? "top-[40px]" : "top-0",
          isScrolled
            ? "bg-rose-dark/95 backdrop-blur-md py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="container-luxury">
          <nav className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-blush hover:text-gold-light transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className={cn(
                "font-serif italic text-2xl md:text-3xl transition-colors duration-300 text-center lg:text-left",
                isScrolled ? "text-blush" : "text-rose-dark"
              )}
            >
              Manisha Jewels
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.slice(0, 5).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "nav-link text-[12px] uppercase tracking-[0.12em] transition-colors duration-300",
                    isScrolled ? "text-blush" : "text-text-dark"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Link
                href="/wishlist"
                className={cn(
                  "p-2 transition-colors duration-300 relative",
                  isScrolled
                    ? "text-blush hover:text-gold-light"
                    : "text-rose-dark hover:text-rose"
                )}
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {ids.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose text-blush text-[10px] font-medium rounded-full flex items-center justify-center">
                    {ids.length}
                  </span>
                )}
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "hidden sm:block text-nav uppercase tracking-[0.12em] transition-colors duration-300",
                  isScrolled
                    ? "text-blush hover:text-gold-light"
                    : "text-rose-dark hover:text-rose"
                )}
              >
                Book Consultation
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[100] bg-rose-dark transition-transform duration-500 lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="container-luxury py-5">
          <div className="flex items-center justify-between mb-12">
            <span className="font-serif italic text-2xl text-blush">
              Manisha Jewels
            </span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-blush hover:text-gold-light transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-3xl text-blush hover:text-gold-light transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-12 pt-8 border-t border-petal-mid/30">
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-primary w-full text-center"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Tab Bar (Mobile Only) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-blush border-t border-petal-mid lg:hidden">
        <div className="flex items-center justify-around py-3">
          <Link
            href="/"
            className="flex flex-col items-center gap-1 text-text-light hover:text-rose transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            <span className="text-[9px] uppercase tracking-wider">Home</span>
          </Link>
          <Link
            href="/collections"
            className="flex flex-col items-center gap-1 text-text-light hover:text-rose transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
            <span className="text-[9px] uppercase tracking-wider">Shop</span>
          </Link>
          <Link
            href="/wishlist"
            className="flex flex-col items-center gap-1 text-text-light hover:text-rose transition-colors relative"
          >
            <div className="relative">
              <Heart className="w-5 h-5" />
              {ids.length > 0 && (
                <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 bg-rose text-blush text-[8px] font-medium rounded-full flex items-center justify-center">
                  {ids.length}
                </span>
              )}
            </div>
            <span className="text-[9px] uppercase tracking-wider">Wishlist</span>
          </Link>
          <Link
            href="/contact"
            className="flex flex-col items-center gap-1 text-text-light hover:text-rose transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="text-[9px] uppercase tracking-wider">Account</span>
          </Link>
        </div>
      </div>
    </>
  );
}
