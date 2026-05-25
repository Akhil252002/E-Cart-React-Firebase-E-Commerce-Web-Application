import React, { createContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
// used for popup notification

export const CartContext = createContext(); //is used to create global context

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const storeData = localStorage.getItem("cart");
      return storeData ? JSON.parse(storeData) : [];
    } catch {
      return [];
    }
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]); 

  // Add to Cart
  const addToCart = (product) => {
    if (!product) return;

    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);  //checks whether product already exists in cart

      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });

    toast.success("Added To Cart");
  };

  // Remove
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Increment
  const incrementQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  };

  // Decrement
  const decrementQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        incrementQty,
        decrementQty,
        setCart, // for clear cart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
