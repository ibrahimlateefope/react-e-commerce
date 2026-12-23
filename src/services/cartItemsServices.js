import axios from "axios";
import api from "../api/axiosConfig";
export const fetchCartItems = async (expand = "") => {
  const url = expand ? `cart-items?expand=${expand}` : "cart-items";
  const response = await api.get(url);
  return response.data;
};
export const updateCartItem = async (productId, data) => {
  const response = await api.put(`cart-items/${productId}`, data);
  return response.data;
};
export const addCartItem = async (id, quantity) => {
  const response = await api.post("cart-items", {
    productId: id,
    quantity,
  });
  return response.data;
};
export const deleteCartItem = async (productId) => {
  await api.delete(`cart-items/${productId}`);
};
export const fetchDeliveryOptions = async () => {
  const response = await api.get(
    "delivery-options?expand=estimatedDeliveryTime",
  );
  return response.data;
};
export const fetchPaymentSummary = async () => {
  const response = await api.get("payment-summary");
  return response.data;
};
export const createOrder = async () => {
  const response = await api.post("orders");
  return response.data;
};
