import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import ProductGrid from "@/components/home/ProductGrid";
import BrandStory from "@/components/home/BrandStory";
import IndiaMap from "@/components/home/IndiaMap";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProductGrid />
      <BrandStory />
      <IndiaMap />
      <Footer />
    </div>
  );
};

export default Index;
