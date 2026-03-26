import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { PageCurtain } from "@/components/animations/PageCurtain";
import { PageTransition } from "@/components/animations/PageTransition";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { LenisProvider } from "@/components/LenisProvider";
import { WishlistProvider } from "@/hooks/useWishlist";

export const metadata: Metadata = {
  title: "Manisha Jewels | Fine Craftsmanship. Forever Pieces.",
  description:
    "Romantic, modern luxury jewellery for the contemporary Indian woman. Discover handcrafted rings, necklaces, earrings, and bridal collections.",
  keywords: [
    "luxury jewellery",
    "Indian jewellery",
    "gold jewellery",
    "bridal jewellery",
    "handcrafted jewellery",
  ],
  authors: [{ name: "Manisha Jewels" }],
  openGraph: {
    title: "Manisha Jewels | Fine Craftsmanship. Forever Pieces.",
    description:
      "Romantic, modern luxury jewellery for the contemporary Indian woman.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LenisProvider>
          <WishlistProvider>
            <PageCurtain />
            <PageTransition />
            <CustomCursor />
            <Navbar />
            <main>{children}</main>
          </WishlistProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
