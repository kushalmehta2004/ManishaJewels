import { Hero } from "@/sections/Hero";
import { CategoryGrid } from "@/sections/CategoryGrid";
import { NewArrivals } from "@/sections/NewArrivals";
import { MondayWithManisha } from "@/sections/MondayWithManisha";
import { Newsletter } from "@/sections/Newsletter";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <NewArrivals />
      <MondayWithManisha />
      <Newsletter />
      <Footer />
    </>
  );
}
