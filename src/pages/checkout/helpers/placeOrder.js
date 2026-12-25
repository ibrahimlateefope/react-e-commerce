import { createOrder } from "../../../services/cartItemsServices";
export const placeOrder = async (handle) => {
  try {
    const response = await createOrder();
    handle();
  } catch (error) {
    console.error(error);
  }
};
