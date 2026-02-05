import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { CategoriesGrid } from "@/components/home/categories-grid";
import { FeaturedProducts } from "@/components/home/featured-products";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoriesGrid />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  );
}
