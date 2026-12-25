import CartCard from "./CartCard.jsx";
import React, { useState, useEffect } from "react";
import CheckoutHeader from "../../components/CheckoutHeader";
import { useCart } from "../../context/CartContext";
import {
  fetchDeliveryOptions,
  fetchPaymentSummary,
} from "../../services/cartItemsServices";
import LoadingSpinner from "../../components/LoadingSpinner";
import PaymentSummary from "./PaymentSummary";

const Checkout = () => {
  const { cartItems, loading: cartLoading } = useCart();
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState({});
  const [error, setError] = useState(null);
  const [extrasLoading, setExtrasLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [optionsData, paymentsData] = await Promise.all([
          fetchDeliveryOptions(),
          fetchPaymentSummary(),
        ]);
        setDeliveryOptions(optionsData || []);
        setPaymentSummary(paymentsData || {});
      } catch (err) {
        console.error(err);
        setError("Failed to load checkout data.");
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
        <div className="font-bold text-2xl mb-4.5">Review your order</div>
        {(cartLoading || extrasLoading) && (
          <LoadingSpinner label="Loading cart..." />
        )}
        {!cartLoading && !extrasLoading && error && (
          <div className="text-center mt-20 text-red-600">
            <p>{error}</p>
          </div>
        )}
        {!cartLoading && !extrasLoading && !error && cartItems.length === 0 && (
          <div className="text-center mt-20 text-gray-500">
            <p>Your cart is empty.</p>
          </div>
        )}
        {!cartLoading && !extrasLoading && !error && cartItems.length > 0 && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-x-3 items-start">
              <div>
                {deliveryOptions.length > 0 &&
                  cartItems.map((item) => {
                    return (
                      <CartCard
                        key={item.id}
                        productId={item.productId}
                        {...item.product}
                        quantity={item.quantity}
                        deliveryOptions={deliveryOptions}
                        deliveryOptionId={item.deliveryOptionId}
                      />
                    );
                  })}
              </div>
              {paymentSummary && cartItems.length > 0 && (
                <PaymentSummary paymentSummary={paymentSummary} />
              )}
            </div>
          </>
        )}
      </main>
    </>
  );
};

export default Checkout;
