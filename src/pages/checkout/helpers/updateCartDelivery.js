import { updateCartItem } from "../../../services/cartItemsServices";
export const updateDelivery = async (productId, deliveryOptionId, onUpdate) => {
  try {
    const response = await updateCartItem(productId, {
      deliveryOptionId: String(deliveryOptionId),
    });
    onUpdate();
  } catch (error) {
    console.error(error);
  }
};
