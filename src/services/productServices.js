import api from "../api/axiosConfig";
const productService = async (productSetter) => {
  try {
    const response = await api.get("products", { expand: "product" });
    if (productSetter) {
      productSetter(response.data);
    }
  } catch (e) {
    console.error(e.message);
  }
};
export default productService;
