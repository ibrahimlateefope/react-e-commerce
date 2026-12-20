import React, { createContext, useContext, useEffect, useState } from "react";
import { fetchCartItems } from "../services/cartItemsServices";
const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetchCartItems();
        setCartItems(response || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    setTimeout(function () {
      fetchData();
    }, 2000);
  }, []);
  const totalQuantity = cartItems.reduce((acc, item) => {
    return acc + item.quantity;
  }, 0);
  return (
    <CartContext.Provider
      value={{ cartItems, setCartItems, totalQuantity, loading }}
    >
      {children}
    </CartContext.Provider>
  );
};
export const useCart = () => useContext(CartContext);
