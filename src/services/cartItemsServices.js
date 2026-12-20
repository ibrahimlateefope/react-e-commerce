import axios from "axios";
import api from "../api/axiosConfig";
export const fetchCartItems = async () => {
  const response = await api.get("cart-items");
  return response.data;
};


