import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import FeaturedSection from "@/components/FeaturedSection";
import Footer from "@/components/Footer";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import { Toaster } from "@/components/ui/toaster";

const Index = () => {
  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen">
          <Header />
          <Hero />
          <FeaturedSection />
          <ProductGrid />
          <Footer />
          <Toaster />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
};

export default Index;
