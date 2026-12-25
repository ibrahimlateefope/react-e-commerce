import React from "react";
import { formatCurrency } from "../../helper/formatCurrency";
import { useNavigate } from "react-router";
import { useCart } from "../../context/CartContext";
import { placeOrder } from "./helpers/placeOrder";
const PaymentSummary = ({ paymentSummary }) => {
  if (!paymentSummary) return null;
  const { loadCart } = useCart();
  const navigate = useNavigate();
  return (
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

      <button
        className="w-full py-3 rounded-sm mt-5 mb-4.75 bg-green-700 text-white font-medium cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none"
        onClick={() => {
          placeOrder(loadCart);
          navigate("/orders");
        }}
      >
        Place your order
      </button>
    </div>
  );
};

export default PaymentSummary;
