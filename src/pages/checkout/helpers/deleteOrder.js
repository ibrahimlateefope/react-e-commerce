import { deleteCartItem } from "../../../services/cartItemsServices";
export const deleteOrder = async (productId, handleCart) => {
  try {
    const response = await deleteCartItem(productId);
    handleCart();
  } catch (error) {
    console.error(error);
  }
};
