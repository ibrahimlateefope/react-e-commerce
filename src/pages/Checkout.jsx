import React, { useState, useEffect } from "react";
import CheckoutHeader from "../components/CheckoutHeader";
import { useCart } from "../context/CartContext";
import {
  fetchDeliveryOptions,
  fetchPaymentSummary,
} from "../services/cartItemsServices";
import { formatCurrency } from "../helper/formatCurrency";
import { formatDate } from "../helper/formatDate";
const CartCard = ({
  image,
  name,
  priceCents,
  quantity,
  deliveryOptions,
  deliveryOptionId,
}) => {
  const [selectedDate, setSelectedDate] = useState(null);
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
          <div className="text-sm">
            <span>
              Quantity: <span className="quantity-label">{quantity}</span>
            </span>
            <span className="text-green-700 hover:opacity-75 active:opacity-50 cursor-pointer ml-2">
              Update
            </span>
            <span className="text-green-700 hover:opacity-75 active:opacity-50 cursor-pointer ml-2">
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
                    name={`delivery-option-${id}`}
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
          {/*<label className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer">
            <input
              type="radio"
              defaultChecked
              className="mt-0.75 mr-1.25 cursor-pointer"
              name="delivery-option-1"
            />
            <div>
              <div className="font-medium mb-0.75">Tuesday, June 21</div>
              <div className="text-gray-500 text-sm">FREE Shipping</div>
            </div>
          </label>
          <label className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer">
            <input
              type="radio"
              className="mt-0.75 mr-1.25 cursor-pointer"
              name="delivery-option-1"
            />
            <div>
              <div className="font-medium mb-0.75">Wednesday, June 15</div>
              <div className="text-gray-500 text-sm">
                ${formatCurrency(priceCents)}- Shipping
              </div>
            </div>
          </label>
          <label className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer">
            <input
              type="radio"
              className="mt-0.75 mr-1.25 cursor-pointer"
              name="delivery-option-1"
            />
            <div>
              <div className="font-medium mb-0.75">Monday, June 13</div>
              <div className="text-gray-500 text-sm">$9.99 - Shipping</div>
            </div>
          </label>*/}
        </div>
      </div>
    </div>
  );
};
const Checkout = () => {
  const { cartItems, totalQuantity, loading: cartLoading } = useCart();
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState({});
  const [extrasLoading, setExtrasLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [optionsData, paymentsData] = await Promise.all([
          fetchDeliveryOptions(),
          fetchPaymentSummary(),
        ]);
        console.log(optionsData);
        setDeliveryOptions(optionsData || []);
        setPaymentSummary(paymentsData || {});
      } catch (err) {
        console.error(err);
      } finally {
        setExtrasLoading(false);
      }
    };
    fetchData();
  }, [cartItems]);
  return (
    <>
      <title>Checkout</title>
      <CheckoutHeader />

      <main className="max-w-6xl px-7.5 mt-35 mb-25 mx-auto">
        {(cartLoading || extrasLoading) && (
          <div className="flex flex-col justify-center items-center min-h-[70vh] gap-3">
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 rounded-full border-4 border-green-200"></div>
              <div className="absolute inset-0 rounded-full border-4 border-green-700 border-t-transparent animate-spin"></div>
            </div>
            <p className="text-gray-500 text-sm font-medium tracking-wide">
              Loading cart...
            </p>
          </div>
        )}
        {!cartLoading && !extrasLoading && (
          <>
            <div className="font-bold text-2xl mb-4.5">Review your order</div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-x-3 items-start">
              <div className="order-summary">
                {deliveryOptions.length > 0 &&
                  cartItems.map((item) => {
                    return (
                      <CartCard
                        key={item.id}
                        {...item.product}
                        quantity={item.quantity}
                        deliveryOptions={deliveryOptions}
                        deliveryOptionId={item.deliveryOptionId}
                      />
                    );
                  })}
              </div>
              {paymentSummary && (
                <div className="border border-gray-200 rounded-sm px-4.5 pt-4.5 pb-1.25">
                  <div className="font-bold text-lg mb-3">Payment Summary</div>

                  <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25">
                    <div>Items ({paymentSummary.totalItems}):</div>
                    <div className="text-right">
                      ${formatCurrency(paymentSummary.productCostCents)}
                    </div>
                  </div>

                  <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25">
                    <div>Shipping &amp; handling:</div>
                    <div className="text-right">
                      ${formatCurrency(paymentSummary.shippingCostCents)}
                    </div>
                  </div>

                  <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25 border-t border-gray-200 pt-2.25">
                    <div>Total before tax:</div>
                    <div className="text-right">
                      ${formatCurrency(paymentSummary.totalCostBeforeTaxCents)}
                    </div>
                  </div>

                  <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25">
                    <div>Estimated tax (10%):</div>
                    <div className="text-right">
                      ${formatCurrency(paymentSummary.taxCents)}
                    </div>
                  </div>

                  <div className="grid grid-cols-[1fr_auto] text-lg font-bold text-green-700 border-t border-gray-200 pt-4.5 mb-2.25">
                    <div>Order total:</div>
                    <div className="text-right">
                      ${formatCurrency(paymentSummary.totalCostCents)}
                    </div>
                  </div>

                  <button className="w-full py-3 rounded-sm mt-5 mb-4.75 bg-green-700 text-white font-medium cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none">
                    Place your order
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </>
  );
};

export default Checkout;
