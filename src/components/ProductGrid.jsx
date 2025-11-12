import { useState } from "react";
import ProductCard from "./ProductCard";
import ProductQuickView from "./ProductQuickView";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import productDress1 from "@/assets/product-dress-1.jpg";
import productDress2 from "@/assets/product-dress-2.jpg";
import productDress3 from "@/assets/product-dress-3.jpg";
import productTop1 from "@/assets/product-top-1.jpg";
import productTop2 from "@/assets/product-top-2.jpg";
import productShoe1 from "@/assets/product-shoe-1.jpg";
import productAccessory1 from "@/assets/product-accessory-1.jpg";

const allProducts = [
  { id: 1, name: "Evening Halter Dress", price: 850, category: "Dresses", image: productDress1 },
  { id: 2, name: "Silk Midi Dress", price: 680, category: "Dresses", image: productDress2 },
  { id: 3, name: "Velvet Evening Gown", price: 1250, category: "Dresses", image: productDress3 },
  { id: 4, name: "Linen Wrap Dress", price: 420, category: "Dresses", image: productDress2 },
  { id: 5, name: "Cocktail Mini Dress", price: 595, category: "Dresses", image: productDress1 },
  { id: 6, name: "Maxi Slip Dress", price: 740, category: "Dresses", image: productDress3 },
  { id: 7, name: "Pleated Midi Dress", price: 560, category: "Dresses", image: productDress2 },
  { id: 8, name: "Satin Cami Dress", price: 485, category: "Dresses", image: productDress1 },
  { id: 9, name: "Classic White Shirt", price: 320, category: "Tops", image: productTop1 },
  { id: 10, name: "Cashmere Turtleneck", price: 580, category: "Tops", image: productTop2 },
  { id: 11, name: "Silk Blouse", price: 420, category: "Tops", image: productTop1 },
  { id: 12, name: "Oversized Knit", price: 395, category: "Tops", image: productTop2 },
  { id: 13, name: "Tailored Blazer", price: 720, category: "Tops", image: productTop1 },
  { id: 14, name: "Ribbed Knit Top", price: 285, category: "Tops", image: productTop2 },
  { id: 15, name: "Satin Camisole", price: 240, category: "Tops", image: productTop1 },
  { id: 16, name: "Merino Wool Cardigan", price: 450, category: "Tops", image: productTop2 },
  { id: 17, name: "Leather Pumps", price: 620, category: "Shoes", image: productShoe1 },
  { id: 18, name: "Strappy Heels", price: 545, category: "Shoes", image: productShoe1 },
  { id: 19, name: "Block Heel Mules", price: 485, category: "Shoes", image: productShoe1 },
  { id: 20, name: "Pointed Toe Flats", price: 395, category: "Shoes", image: productShoe1 },
  { id: 21, name: "Kitten Heels", price: 420, category: "Shoes", image: productShoe1 },
  { id: 22, name: "Ankle Boots", price: 780, category: "Shoes", image: productShoe1 },
  { id: 23, name: "Structured Handbag", price: 980, category: "Accessories", image: productAccessory1 },
  { id: 24, name: "Leather Tote", price: 850, category: "Accessories", image: productAccessory1 },
  { id: 25, name: "Chain Shoulder Bag", price: 720, category: "Accessories", image: productAccessory1 },
  { id: 26, name: "Silk Scarf", price: 185, category: "Accessories", image: productAccessory1 },
  { id: 27, name: "Leather Belt", price: 240, category: "Accessories", image: productAccessory1 },
  { id: 28, name: "Evening Clutch", price: 450, category: "Accessories", image: productAccessory1 },
];

const ProductGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((product) => product.category === selectedCategory);

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-4xl font-serif font-bold text-center mb-12">
        Shop Our Collection
      </h2>

      <Tabs defaultValue="All" className="mb-12">
        <TabsList className="w-full justify-center bg-transparent border-b border-border rounded-none h-auto p-0">
          {["All", "Dresses", "Tops", "Shoes", "Accessories"].map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              onClick={() => setSelectedCategory(category)}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </div>

      <ProductQuickView
        product={quickViewProduct}
        open={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
};

export default ProductGrid;
