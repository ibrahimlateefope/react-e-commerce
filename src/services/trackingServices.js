import api from "../api/axiosConfig";
export const fetchTracking = async (orderId) => {
  const response = await api.get(`orders/${orderId}?expand=products`);
  return response.data;
};
