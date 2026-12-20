import axios from "axios";
import api from "../api/axiosConfig";
const cartItemsServices = async (cartItemsSetter) => {
  try {
    const response = await api.get("cart-items");
    console.log(response.data);
    if (cartItemsSetter) {
      cartItemsSetter(response.data);
    }
  } catch (e) {
    console.error(e.message);
  }
};

export default cartItemsServices;