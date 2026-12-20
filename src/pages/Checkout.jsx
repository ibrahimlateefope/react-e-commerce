import React from "react";
import CheckoutHeader from "../components/CheckoutHeader";

const Checkout = () => {
  return (
    <>
      <title>Checkout</title>
      <CheckoutHeader />

      <main className="max-w-6xl px-7.5 mt-35 mb-25 mx-auto">
        <div className="font-bold text-2xl mb-4.5">Review your order</div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-x-3 items-start">
          <div className="order-summary">
            {/* Cart Item 1 */}
            <div className="border border-gray-200 rounded-sm p-4.5 mb-3">
              <div className="text-green-700 font-bold text-lg mt-1.25 mb-5.5">
                Delivery date: Tuesday, June 21
              </div>

              <div className="grid grid-cols-[100px_1fr] lg:grid-cols-[100px_1fr_1fr] gap-x-6.25 gap-y-7.5 lg:gap-y-0 items-center">
                <img
                  className="max-w-full max-h-30 mx-auto"
                  src="images/products/athletic-cotton-socks-6-pairs.jpg"
                  alt="Socks"
                />

                <div>
                  <div className="font-bold mb-2">
                    Black and Gray Athletic Cotton Socks - 6 Pairs
                  </div>
                  <div className="font-bold mb-1.25">$10.90</div>
                  <div className="text-sm">
                    <span>
                      Quantity: <span className="quantity-label">2</span>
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
                  <div className="font-bold mb-2.5">
                    Choose a delivery option:
                  </div>
                  <label className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer">
                    <input
                      type="radio"
                      defaultChecked
                      className="mt-0.75 mr-1.25 cursor-pointer"
                      name="delivery-option-1"
                    />
                    <div>
                      <div className="font-medium mb-0.75">
                        Tuesday, June 21
                      </div>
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
                      <div className="font-medium mb-0.75">
                        Wednesday, June 15
                      </div>
                      <div className="text-gray-500 text-sm">
                        $4.99 - Shipping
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
                      <div className="text-gray-500 text-sm">
                        $9.99 - Shipping
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Cart Item 2 */}
            <div className="border border-gray-200 rounded-sm p-4.5 mb-3">
              <div className="text-green-700 font-bold text-lg mt-1.25 mb-5.5">
                Delivery date: Wednesday, June 15
              </div>

              <div className="grid grid-cols-[100px_1fr] lg:grid-cols-[100px_1fr_1fr] gap-x-6.25 gap-y-7.5 lg:gap-y-0 items-center">
                <img
                  className="max-w-full max-h-30 mx-auto"
                  src="images/products/intermediate-composite-basketball.jpg"
                  alt="Basketball"
                />

                <div>
                  <div className="font-bold mb-2">
                    Intermediate Size Basketball
                  </div>
                  <div className="font-bold mb-1.25">$20.95</div>
                  <div className="text-sm">
                    <span>
                      Quantity: <span className="quantity-label">1</span>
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
                  <div className="font-bold mb-2.5">
                    Choose a delivery option:
                  </div>
                  <label className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer">
                    <input
                      type="radio"
                      className="mt-0.75 mr-1.25 cursor-pointer"
                      name="delivery-option-2"
                    />
                    <div>
                      <div className="font-medium mb-0.75">
                        Tuesday, June 21
                      </div>
                      <div className="text-gray-500 text-sm">FREE Shipping</div>
                    </div>
                  </label>
                  <label className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer">
                    <input
                      type="radio"
                      defaultChecked
                      className="mt-0.75 mr-1.25 cursor-pointer"
                      name="delivery-option-2"
                    />
                    <div>
                      <div className="font-medium mb-0.75">
                        Wednesday, June 15
                      </div>
                      <div className="text-gray-500 text-sm">
                        $4.99 - Shipping
                      </div>
                    </div>
                  </label>
                  <label className="grid grid-cols-[24px_1fr] mb-3 cursor-pointer">
                    <input
                      type="radio"
                      className="mt-0.75 mr-1.25 cursor-pointer"
                      name="delivery-option-2"
                    />
                    <div>
                      <div className="font-medium mb-0.75">Monday, June 13</div>
                      <div className="text-gray-500 text-sm">
                        $9.99 - Shipping
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-sm px-4.5 pt-4.5 pb-1.25">
            <div className="font-bold text-lg mb-3">Payment Summary</div>

            <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25">
              <div>Items (3):</div>
              <div className="text-right">$42.75</div>
            </div>

            <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25">
              <div>Shipping &amp; handling:</div>
              <div className="text-right">$4.99</div>
            </div>

            <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25 border-t border-gray-200 pt-2.25">
              <div>Total before tax:</div>
              <div className="text-right">$47.74</div>
            </div>

            <div className="grid grid-cols-[1fr_auto] text-sm mb-2.25">
              <div>Estimated tax (10%):</div>
              <div className="text-right">$4.77</div>
            </div>

            <div className="grid grid-cols-[1fr_auto] text-lg font-bold text-green-700 border-t border-gray-200 pt-4.5 mb-2.25">
              <div>Order total:</div>
              <div className="text-right">$52.51</div>
            </div>

            <button className="w-full py-3 rounded-sm mt-5 mb-4.75 bg-green-700 text-white font-medium cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none">
              Place your order
            </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default Checkout;
