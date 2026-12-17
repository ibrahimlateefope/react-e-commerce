import React from "react";
import { Link } from "react-router";
import Header from "../components/Header";

const Orders = () => {
  return (
    <>
      <Header />

      <main>
        <div className="max-w-4xl mt-24 mb-24 px-5 mx-auto">
          <div className="font-bold text-2xl mb-6">Your Orders</div>

          <div className="grid grid-cols-1 gap-12">
            {/* Order Container 1 */}
            <div className="border border-gray-300 rounded">
              {/* Order Header */}
              <div className="bg-white border-b border-gray-300 flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:px-6 sm:py-5 rounded-t leading-relaxed sm:leading-normal">
                <div className="flex flex-col sm:flex-row shrink-0">
                  <div className="grid grid-cols-[auto_1fr] sm:block mr-0 sm:mr-11 mb-2 sm:mb-0">
                    <div className="font-bold mr-1.5 sm:mr-0">
                      Order Placed:
                    </div>
                    <div>August 12</div>
                  </div>

                  <div className="grid grid-cols-[auto_1fr] sm:block mr-0 sm:mr-11">
                    <div className="font-bold mr-1.5 sm:mr-0">Total:</div>
                    <div>$35.06</div>
                  </div>
                </div>

                <div className="grid grid-cols-[auto_1fr] sm:block shrink-0 mt-2 sm:mt-0">
                  <div className="font-bold mr-1.5 sm:mr-0 sm:inline">
                    Order ID:
                  </div>
                  <div className="sm:inline">
                    27cba69d-4c3d-4098-b42d-ac7fa62b7664
                  </div>
                </div>
              </div>

              {/* Order Details Grid */}
              <div className="px-6 py-10 grid grid-cols-1 sm:grid-cols-[110px_1fr] lg:grid-cols-[110px_1fr_220px] gap-x-9 gap-y-15 sm:gap-y-0 pb-2 lg:pb-10 items-center">
                {/* Product 1 */}
                <div className="text-center mb-6 sm:mb-0">
                  <img
                    className="max-w-28 sm:max-w-36 lg:max-w-28 max-h-28 sm:max-h-36 lg:max-h-28 mx-auto"
                    src="images/products/athletic-cotton-socks-6-pairs.jpg"
                    alt="Socks"
                  />
                </div>

                <div>
                  <div className="font-bold mb-1 sm:mb-2.5">
                    Black and Gray Athletic Cotton Socks - 6 Pairs
                  </div>

                  <div className="mb-1">Arriving on: August 15</div>
                  <div className="mb-2 sm:mb-4">Quantity: 1</div>

                  <button className="text-sm w-full sm:w-36 h-9 rounded flex items-center justify-center text-white bg-green-700 border border-transparent cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none mb-2.5 sm:mb-0">
                    <img
                      className="w-5 mr-2.5"
                      src="images/icons/buy-again.png"
                      alt=""
                    />
                    <span>Add to Cart</span>
                  </button>
                </div>

                <div className="self-start lg:col-auto sm:col-start-2 mb-8 sm:mb-8 lg:mb-0">
                  <Link to="/tracking">
                    <button className="w-full sm:w-36 lg:w-full text-sm p-2 sm:py-2 sm:px-3 text-gray-800 bg-white border border-gray-300 rounded cursor-pointer shadow-sm hover:bg-gray-50 active:bg-gray-100 active:shadow-none">
                      Track package
                    </button>
                  </Link>
                </div>

                {/* Product 2 */}
                <div className="text-center mb-6 sm:mb-0">
                  <img
                    className="max-w-28 sm:max-w-36 lg:max-w-28 max-h-28 sm:max-h-36 lg:max-h-28 mx-auto"
                    src="images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg"
                    alt="T-shirt"
                  />
                </div>

                <div>
                  <div className="font-bold mb-1 sm:mb-2.5">
                    Adults Plain Cotton T-Shirt - 2 Pack
                  </div>

                  <div className="mb-1">Arriving on: August 19</div>
                  <div className="mb-2 sm:mb-4">Quantity: 2</div>

                  <button className="text-sm w-full sm:w-36 h-9 rounded flex items-center justify-center text-white bg-green-700 border border-transparent cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none mb-2.5 sm:mb-0">
                    <img
                      className="w-5 mr-2.5"
                      src="images/icons/buy-again.png"
                      alt=""
                    />
                    <span>Add to Cart</span>
                  </button>
                </div>

                <div className="self-start lg:col-auto sm:col-start-2 mb-16 sm:mb-8 lg:mb-0">
                  <Link to="/tracking">
                    <button className="w-full sm:w-36 lg:w-full text-sm p-2 sm:py-2 sm:px-3 text-gray-800 bg-white border border-gray-300 rounded cursor-pointer shadow-sm hover:bg-gray-50 active:bg-gray-100 active:shadow-none">
                      Track package
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Order Container 2 */}
            <div className="border border-gray-300 rounded">
              {/* Order Header */}
              <div className="bg-white border-b border-gray-300 flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:px-6 sm:py-5 rounded-t leading-relaxed sm:leading-normal">
                <div className="flex flex-col sm:flex-row shrink-0">
                  <div className="grid grid-cols-[auto_1fr] sm:block mr-0 sm:mr-11 mb-2 sm:mb-0">
                    <div className="font-bold mr-1.5 sm:mr-0">
                      Order Placed:
                    </div>
                    <div>June 10</div>
                  </div>

                  <div className="grid grid-cols-[auto_1fr] sm:block mr-0 sm:mr-11">
                    <div className="font-bold mr-1.5 sm:mr-0">Total:</div>
                    <div>$41.90</div>
                  </div>
                </div>

                <div className="grid grid-cols-[auto_1fr] sm:block shrink-0 mt-2 sm:mt-0">
                  <div className="font-bold mr-1.5 sm:mr-0 sm:inline">
                    Order ID:
                  </div>
                  <div className="sm:inline">
                    b6b6c212-d30e-4d4a-805d-90b52ce6b37d
                  </div>
                </div>
              </div>

              {/* Order Details Grid */}
              <div className="px-6 py-10 grid grid-cols-1 sm:grid-cols-[110px_1fr] lg:grid-cols-[110px_1fr_220px] gap-x-9 pb-2 lg:pb-10 items-center">
                <div className="text-center mb-6 sm:mb-0">
                  <img
                    className="max-w-28 sm:max-w-36 lg:max-w-28 max-h-28 sm:max-h-36 lg:max-h-28 mx-auto"
                    src="images/products/intermediate-composite-basketball.jpg"
                    alt="Basketball"
                  />
                </div>

                <div>
                  <div className="font-bold mb-1 sm:mb-2.5">
                    Intermediate Size Basketball
                  </div>

                  <div className="mb-1">Arriving on: June 17</div>
                  <div className="mb-2 sm:mb-4">Quantity: 2</div>

                  <button className="text-sm w-full sm:w-36 h-9 rounded flex items-center justify-center text-white bg-green-700 border border-transparent cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none mb-2.5 sm:mb-0">
                    <img
                      className="w-5 mr-2.5"
                      src="images/icons/buy-again.png"
                      alt=""
                    />
                    <span>Add to Cart</span>
                  </button>
                </div>

                <div className="self-start lg:col-auto sm:col-start-2 mb-16 sm:mb-8 lg:mb-0">
                  <Link to="/tracking">
                    <button className="w-full sm:w-36 lg:w-full text-sm p-2 sm:py-2 sm:px-3 text-gray-800 bg-white border border-gray-300 rounded cursor-pointer shadow-sm hover:bg-gray-50 active:bg-gray-100 active:shadow-none">
                      Track package
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Orders;
