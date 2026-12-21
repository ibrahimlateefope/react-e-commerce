import api from "../api/axiosConfig";
export const fetchOrders = async () => {
  const response = await api.get("orders?expand=products");
  return response.data;
};
