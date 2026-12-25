import { updateCartItem } from "../../../services/cartItemsServices";
export const updateQuantity = async (productId, quantity, handleCart) => {
  try {
    const response = await updateCartItem(productId, {
      quantity: Number(quantity),
    });
    handleCart();
  } catch (error) {
    console.error(error);
  }
};
