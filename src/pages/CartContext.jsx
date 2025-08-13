// CartContext.js
import { createContext, useContext, useState, useEffect } from "react";
import API from "./api";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const incrementCart = () => setCartCount((prev) => prev + 1);

  const fetchCartCount = async () => {
    try {
      const username = localStorage.getItem("username");
      if (username) {
        const res = await API.get("/api/cart/count", {
          params: { username },
        });
        setCartCount(res.data || 0);
      }
    } catch (err) {
      console.error("Error fetching cart count", err);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, incrementCart, fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
