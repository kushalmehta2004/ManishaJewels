"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";

const footerLinks = {
  collections: [
    { label: "Rings", href: "/collections?category=rings" },
    { label: "Necklaces", href: "/collections?category=necklaces" },
    { label: "Earrings", href: "/collections?category=earrings" },
    { label: "Bracelets", href: "/collections?category=bracelets" },
    { label: "Bridal", href: "/bridal" },
  ],
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Monday with Manisha", href: "/monday-with-manisha" },
    { label: "Shipping & Returns", href: "#" },
    { label: "Size Guide", href: "#" },
  ],
  contact: [
    { label: "hello@manishajewels.com", href: "mailto:hello@manishajewels.com" },
    { label: "+91 98765 43210", href: "tel:+919876543210" },
    { label: "Mumbai, India", href: "#" },
  ],
};

const socialLinks = [
  { 
    icon: () => (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" strokeWidth="2"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2"/>
      </svg>
    ), 
    href: "https://instagram.com/manishajewels", 
    label: "Instagram" 
  },
  { icon: MapPin, href: "https://pinterest.com/manishajewels", label: "Pinterest" },
  { 
    icon: () => (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" strokeWidth="2"/>
        <path d="m10 15 5-3-5-3z" strokeWidth="2"/>
      </svg>
    ), 
    href: "https://youtube.com/manishajewels", 
    label: "YouTube" 
  },
  {
    icon: () => (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    href: "https://wa.me/919999999999",
    label: "WhatsApp"
  },
];

export function Footer() {
  return (
    <footer className="bg-rose-dark text-blush pb-24 lg:pb-8">
      <div className="container-luxury py-16 md:py-20">
        {/* Logo */}
        <div className="text-center mb-12">
          <Link href="/" className="font-serif italic text-3xl md:text-4xl text-gold">
            Manisha Jewels
          </Link>
          <p className="mt-4 text-gold-light text-body max-w-md mx-auto">
            Fine craftsmanship. Forever pieces. For the modern Indian woman.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-label text-gold mb-4">ABOUT</h4>
            <p className="text-sm text-petal-mid leading-relaxed">
              Romantic, modern luxury jewellery for the contemporary Indian woman. 
              Designed with passion, crafted with precision.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-label text-gold mb-4">COLLECTIONS</h4>
            <ul className="space-y-3">
              {footerLinks.collections.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-petal-mid hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-label text-gold mb-4">QUICK LINKS</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-petal-mid hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-label text-gold mb-4">CONTACT</h4>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-petal-mid hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="pt-8 border-t border-petal-mid/20 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-petal-mid/30 text-petal-mid hover:border-gold hover:text-gold transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-sans text-[10px] tracking-wide text-petal-mid">
            © {new Date().getFullYear()} Manisha Jewels. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
