import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Featured from "@/components/Featured";
import Archive from "@/components/Archive";
import Highlights from "@/components/Highlights";
import AsWorn from "@/components/AsWorn";
import Footer from "@/components/Footer";
import { getFeaturedProduct, getCollections } from "@/lib/shopify";
import { testimonials } from "@/lib/content";

export default async function HomePage() {
  const [product, colls] = await Promise.all([
    getFeaturedProduct(),
    getCollections(),
  ]);

  return (
    <>
      <Nav />
      <Hero />
      <Featured product={product} />
      <Archive collections={colls} />
      <Highlights />
      <AsWorn testimonials={testimonials} />
      <Footer />
    </>
  );
}
