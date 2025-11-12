import { useState } from "react";
import { Search, Heart, ShoppingCart, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import CartSidebar from "./CartSidebar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-serif font-bold tracking-wider">LUXE</h1>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-primary transition-colors">New Arrivals</a>
              <a href="#" className="hover:text-primary transition-colors">Dresses</a>
              <a href="#" className="hover:text-primary transition-colors">Tops</a>
              <a href="#" className="hover:text-primary transition-colors">Shoes</a>
              <a href="#" className="hover:text-primary transition-colors">Accessories</a>
              <a href="#" className="hover:text-primary transition-colors">Sale</a>
            </nav>

            {/* Right-side actions */}
            <div className="flex items-center gap-2">
              {/* Search bar */}
              <div className="hidden md:flex items-center relative">
                <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search..." className="pl-9 w-64" />
              </div>

              {/* Wishlist button */}
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistItems.length > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                  >
                    {wishlistItems.length}
                  </Badge>
                )}
              </Button>

              {/* Cart button */}
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>

              {/* Mobile menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <nav className="flex flex-col gap-4 mt-8">
                    <a href="#" className="text-lg hover:text-primary transition-colors">New Arrivals</a>
                    <a href="#" className="text-lg hover:text-primary transition-colors">Dresses</a>
                    <a href="#" className="text-lg hover:text-primary transition-colors">Tops</a>
                    <a href="#" className="text-lg hover:text-primary transition-colors">Shoes</a>
                    <a href="#" className="text-lg hover:text-primary transition-colors">Accessories</a>
                    <a href="#" className="text-lg hover:text-primary transition-colors">Sale</a>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Header;
