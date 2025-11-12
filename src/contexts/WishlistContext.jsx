import React, { createContext, useContext, useState } from "react";
import ProductCard from "@/components/ProductCard"; // ✅ fixed import (no curly braces)

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  // ➕ Add to wishlist
  const addToWishlist = (product) => {
    setItems((prevItems) => {
      if (prevItems.find((item) => item.id === product.id)) {
        return prevItems; // Avoid duplicates
      }
      return [...prevItems, product];
    });
  };

  // ❌ Remove from wishlist
  const removeFromWishlist = (productId) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  // 🔍 Check if in wishlist
  const isInWishlist = (productId) => {
    return items.some((item) => item.id === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

// Custom hook for using wishlist anywhere
export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};
