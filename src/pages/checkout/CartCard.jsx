import React, { useState, useEffect } from "react";
import { formatCurrency } from "../../helper/formatCurrency";
import { useCart } from "../../context/CartContext";
import { formatDate } from "../../helper/formatDate";
import { updateDelivery } from "./helpers/updateCartDelivery";
import { updateQuantity } from "./helpers/updateCartQuantity";
import { deleteOrder } from "./helpers/deleteOrder";
const CartCard = ({
  productId,
  image,
  name,
  priceCents,
  quantity,
  deliveryOptions,
  deliveryOptionId,
}) => {
  const { loadCart } = useCart();
  const [selectedDate, setSelectedDate] = useState(null);
  const [editActive, setEditActive] = useState(false);
  const [inputQuantity, setInputQuantity] = useState(quantity);
  useEffect(() => {
    function name() {
      const selectedOption = deliveryOptions.find(
        (item) => item.id == deliveryOptionId,
      );
      setSelectedDate(selectedOption.estimatedDeliveryTimeMs || "");
    }
    name();
  }, []);
  return (
    <div className="border border-gray-200 rounded-sm p-4.5 mb-3">
      <div className="text-green-700 font-bold text-lg mt-1.25 mb-5.5">
        Delivery date: {selectedDate && formatDate(selectedDate)}
      </div>

      <div className="grid grid-cols-[100px_1fr] lg:grid-cols-[100px_1fr_1fr] gap-x-6.25 gap-y-7.5 lg:gap-y-0 items-center">
        <img className="max-w-full max-h-30 mx-auto" src={image} alt="Socks" />

        <div>
          <div className="font-bold mb-2">{name}</div>
          <div className="font-bold mb-1.25">${formatCurrency(priceCents)}</div>
          <div className="text-sm flex">
            <span>
              Quantity:{" "}
              {editActive ? (
                <input
                  type="number"
                  value={inputQuantity}
                  className="border border-black rounded inline-block w-10 px-0.5"
                  onChange={(e) => {
                    setInputQuantity(e.target.value);
                  }}
                />
              ) : (
                <span>{quantity}</span>
              )}
            </span>
            <span
              className="text-green-700 hover:opacity-75 active:opacity-50 cursor-pointer ml-2"
              onClick={() => {
                editActive ? setEditActive(false) : setEditActive(true);
                updateQuantity(productId, inputQuantity, loadCart);
              }}
            >
              Update
            </span>
            <span
              className="text-green-700 hover:opacity-75 active:opacity-50 cursor-pointer ml-2"
              onClick={(e) => deleteOrder(productId, loadCart)}
            >
              Delete
            </span>
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <div className="font-bold mb-2.5">Choose a delivery option:</div>
          {deliveryOptions.map(
            ({ id, deliveryDays, priceCents, estimatedDeliveryTimeMs }) => {
              const deliveryCost =
                priceCents === 0 ? "FREE" : `$${formatCurrency(priceCents)}`;
              return (
                <label
                  className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer"
                  key={id}
                >
                  <input
                    type="radio"
                    checked={deliveryOptionId == id}
                    className="mt-0.75 mr-1.25 cursor-pointer"
                    name={`delivery-option-${productId}`}
                    onChange={() => {
                      updateDelivery(productId, id, loadCart);
                    }}
                  />
                  <div>
                    <div className="font-medium mb-0.75">
                      {formatDate(estimatedDeliveryTimeMs)}
                    </div>
                    <div className="text-gray-500 text-sm">
                      {deliveryCost}- Shipping
                    </div>
                  </div>
                </label>
              );
            },
          )}
        </div>
      </div>
    </div>
  );
};

export default CartCard;
