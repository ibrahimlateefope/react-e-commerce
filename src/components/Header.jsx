import React from "react";
import whiteLogo from "../images/logo-white.png";
import mobileWhiteLogo from "../images/mobile-logo-white.png";
import searchIcon from "../images/icons/search-icon.png";
import cartIcon from "../images/icons/cart-icon.png";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
const Header = () => {
  const { totalQuantity, loading } = useCart();
  return (
    <header className="bg-green-900 px-6.5 py-2.5 flex justify-between items-center text-white overflow-x-hidden font-bold sm:text-2xl sm:px-10 sm:py-5 fixed top-0 left-0 right-0 z-50">
      <div className="min-w-5">
        <Link to="/" className="header-link">
          <img className="hidden sm:block w-60" src={whiteLogo} />
          <img className="sm:hidden w-5" src={mobileWhiteLogo} />
        </Link>
      </div>

      <div className="flex flex-1 w-18 sm:max-w-4xl mx-6">
        <input
          className="flex-1 bg-white text-green-900 px-3.5 py-1.5 rounded-l-lg min-w-1"
          type="text"
          placeholder="Search"
        />

        <button className="w-12 bg-green-200 flex justify-center items-center px-3.5 py-1.5 rounded-r-lg">
          <img className="w-6" src={searchIcon} />
        </button>
      </div>

      <div className="mx-2 sm:mx-4 flex gap-4 items-center min-w-25 sm:gap-6">
        <Link className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </Link>

        <Link
          className="relative flex gap-2.5 sm:gap-6 items-center"
          to="/checkout"
        >
          <img className="w-9.5" src={cartIcon} />
          <div className="absolute text-green-900 left-4.5 bottom-3 font-black text-sm">
            {loading ? (
              <span className="animate-pulse inline-block absolute bottom-1">
                ...
              </span>
            ) : totalQuantity > 0 ? (
              totalQuantity
            ) : null}
          </div>
          <div>Cart</div>
        </Link>
      </div>
    </header>
  );
};

export default Header;
