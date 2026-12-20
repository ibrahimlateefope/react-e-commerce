import React from "react";
import Header from "../components/Header";
import { Link } from "react-router";

const Tracking = () => {
  return (
    <>
      <title>Tracking</title>
      <Header />

      <main className="max-w-4xl mt-22.5 mb-25 px-7.5 mx-auto">
        <div className="order-tracking">
          <Link
            className="inline-block mb-7.5 text-green-700 hover:opacity-75 active:opacity-50 cursor-pointer"
            to="/orders"
          >
            View all orders
          </Link>

          <div className="text-2xl font-bold mb-2.5">
            Arriving on Monday, June 13
          </div>

          <div className="mb-0.75">
            Black and Gray Athletic Cotton Socks - 6 Pairs
          </div>

          <div className="mb-0.75">Quantity: 1</div>

          <img
            className="max-w-37.5 max-h-37.5 mt-6.25 mb-12.5"
            src="images/products/athletic-cotton-socks-6-pairs.jpg"
            alt="Socks"
          />

          <div className="flex flex-col sm:flex-row justify-between text-base sm:text-xl font-medium mb-3.75">
            <div className="mb-0.75 sm:mb-0">Preparing</div>
            <div className="mb-0.75 sm:mb-0 text-green-700">Shipped</div>
            <div className="mb-0.75 sm:mb-0">Delivered</div>
          </div>

          <div className="h-6.25 w-full border border-gray-300 rounded-full overflow-hidden">
            <div className="h-full bg-green-700 rounded-full w-1/2"></div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Tracking;
