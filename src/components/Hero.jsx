import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-xl space-y-6">
          <h2 className="text-5xl md:text-6xl font-serif font-bold leading-tight">
            Spring Collection
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover timeless elegance with our curated designer pieces
          </p>
          <Button variant="hero" size="lg" className="mt-4">
            Explore Collection
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
