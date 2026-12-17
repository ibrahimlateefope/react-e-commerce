import React from "react";
import logo from "../images/logo.png";
import mobileLogo from "../images/mobile-logo.png";
import checkoutLockIcon from "../images/icons/checkout-lock-icon.png";
import { Link } from "react-router";

const CheckoutHeader = () => {
  return (
    <header className="h-15 px-7.5 bg-white flex justify-center fixed top-0 left-0 right-0 z-50 border-b border-gray-200">
      <div className="w-full max-w-6xl flex items-center justify-between">
        <div className="w-50 sm:w-auto">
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

        <div className="flex-1 shrink-0 text-center text-xl sm:text-2xl font-medium flex justify-center mr-15 sm:mr-1.25 text-nowrap">
          Checkout (
          <Link
            className="text-green-700 no-underline cursor-pointer hover:underline"
            to="/"
          >
            3 items
          </Link>
          )
        </div>

        <div className="text-right w-auto sm:w-50 flex items-center justify-end">
          <img className="h-8" src={checkoutLockIcon} alt="Lock" />
        </div>
      </div>
    </header>
  );
};

export default CheckoutHeader;
