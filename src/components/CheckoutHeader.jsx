import React from "react";
import logo from "../images/logo.png";
import mobileLogo from "../images/mobile-logo.png";
import checkoutLockIcon from "../images/icons/checkout-lock-icon.png";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";

const CheckoutHeader = () => {
  const { totalQuantity, loading } = useCart();
  return (
    <header className="h-15 px-4 sm:px-7.5 bg-white flex justify-center fixed top-0 left-0 right-0 z-50 border-b border-gray-200">
      <div className="w-full max-w-6xl flex items-center justify-between">
        <div className="flex-1 flex items-center justify-start">
          <Link to="/">
            <img
              className="h-6.5 hidden sm:inline-block"
              src={logo}
              alt="Logo"
            />
            <img
              className="h-6.5 inline-block sm:hidden"
              src={mobileLogo}
              alt="Logo"
            />
          </Link>
        </div>
        <div className="shrink-0 text-center text-lg sm:text-2xl font-medium flex justify-center whitespace-nowrap px-2">
          Checkout (
          <Link
            className="text-green-700 no-underline cursor-pointer hover:underline px-1.5"
            to="/"
          >
            {loading ? (
              <span className="animate-pulse mx-1.5">--</span>
            ) : (
              totalQuantity
            )}{" "}
            items
          </Link>
          )
        </div>
        <div className="flex-1 flex items-center justify-end">
          <img className="h-8" src={checkoutLockIcon} alt="Lock" />
        </div>
      </div>
    </header>
  );
};

export default CheckoutHeader;
