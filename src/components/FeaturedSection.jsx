import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FeaturedSection = () => {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left main banner */}
        <div className="relative h-[500px] rounded-lg overflow-hidden group">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800')",
            }}
          />
          <div className="relative h-full flex flex-col justify-end p-8 text-white">
            <span className="text-sm uppercase tracking-wider mb-2">
              Limited Time
            </span>
            <h3 className="text-4xl font-serif font-bold mb-3">Summer Sale</h3>
            <p className="text-lg mb-6 opacity-90">
              Up to 50% off on selected items
            </p>
            <Button
              variant="outline"
              className="self-start bg-white text-primary hover:bg-white/90"
            >
              Shop Sale
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right side smaller banners */}
        <div className="grid grid-rows-2 gap-8">
          {/* New Collection */}
          <div className="relative h-[240px] rounded-lg overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800')",
              }}
            />
            <div className="relative h-full flex flex-col justify-end p-6 text-white">
              <h3 className="text-2xl font-serif font-bold mb-2">
                New Collection
              </h3>
              <Button
                variant="ghost"
                size="sm"
                className="self-start text-white hover:text-white hover:bg-white/20 p-0"
              >
                Discover Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Accessories */}
          <div className="relative h-[240px] rounded-lg overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800')",
              }}
            />
            <div className="relative h-full flex flex-col justify-end p-6 text-white">
              <h3 className="text-2xl font-serif font-bold mb-2">Accessories</h3>
              <Button
                variant="ghost"
                size="sm"
                className="self-start text-white hover:text-white hover:bg-white/20 p-0"
              >
                Shop Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
