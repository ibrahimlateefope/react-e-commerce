import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { fetchCartItems } from "../services/cartItemsServices";
const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCart = useCallback(async () => {
    try {
      const response = await fetchCartItems("product");
      console.log(response);
      setCartItems(response || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  });

  useEffect(() => {
    loadCart();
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
