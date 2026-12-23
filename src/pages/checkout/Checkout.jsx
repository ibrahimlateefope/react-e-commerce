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
// ... (I will need to remove the unused import formatCurrency)

const Checkout = () => {
  const { cartItems, loading: cartLoading } = useCart();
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
        <div className="font-bold text-2xl mb-4.5">Review your order</div>
        {(cartLoading || extrasLoading) && (
          <LoadingSpinner label="Loading cart..." />
        )}
        {!cartLoading && !extrasLoading && (
          <>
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
