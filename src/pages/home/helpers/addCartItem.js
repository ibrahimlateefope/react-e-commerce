import { addCartItem } from "../../../services/cartItemsServices";
export const addItem = async (id, quantity, loadCart) => {
  try {
    const response = await addCartItem(id, quantity);
  } catch (error) {
    console.error(`Failed to add item ${error}`);
  }
  await loadCart();
};
