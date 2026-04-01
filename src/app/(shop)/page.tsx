import { Hero } from "@/components/home/hero";
import { FeaturedProducts } from "@/components/home/featured-products";
import { UniverseSection } from "@/components/home/universe-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <UniverseSection />
    </>
  );
}
