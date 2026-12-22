import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import { formatDateMMMMDD } from "../helper/formatDate";
import { formatCurrency } from "../helper/formatCurrency";
import { fetchOrders } from "../services/orderServices";
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await fetchOrders();
        console.log(response);
        setOrders(response || []);
      } catch (error) {
        console.error(error);
      } finally {
        setOrdersLoading(false);
      }
    };
    loadOrders();
  }, []);

  return (
    <>
      <title>Orders</title>
      <Header />

      <main>
        <div className="max-w-4xl mt-24 mb-24 px-5 mx-auto">
          <div className="font-bold text-2xl mb-6">Your Orders</div>
          {ordersLoading && (
            <div className="flex flex-col justify-center items-center min-h-[70vh] gap-3">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-green-200"></div>
                <div className="absolute inset-0 rounded-full border-4 border-green-700 border-t-transparent animate-spin"></div>
              </div>
              <p className="text-gray-500 text-sm font-medium tracking-wide">
                Loading Orders...
              </p>
            </div>
          )}
          {!ordersLoading && (
            <div className="grid grid-cols-1 gap-12">
              {orders.map(({ id, orderTimeMs, totalCostCents, products }) => {
                return (
                  <div className="border border-gray-300 rounded-sm" key={id}>
                    {/* Order Header */}
                    <div className="bg-white border-b border-gray-300 flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:px-6 sm:py-5 rounded-t-sm leading-relaxed sm:leading-normal">
                      <div className="flex flex-col sm:flex-row shrink-0">
                        <div className="grid grid-cols-[auto_1fr] sm:block mr-0 sm:mr-11 mb-2 sm:mb-0">
                          <div className="font-bold mr-1.5 sm:mr-0">
                            Order Placed:
                          </div>
                          <div>{formatDateMMMMDD(orderTimeMs)}</div>
                        </div>

                        <div className="grid grid-cols-[auto_1fr] sm:block mr-0 sm:mr-11">
                          <div className="font-bold mr-1.5 sm:mr-0">Total:</div>
                          <div>${formatCurrency(totalCostCents)}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-[auto_1fr] sm:block shrink-0 mt-2 sm:mt-0">
                        <div className="font-bold mr-1.5 sm:mr-0 sm:inline">
                          Order ID:
                        </div>
                        <div className="sm:inline">{id}</div>
                      </div>
                    </div>

                    {/* Order Details Grid */}
                    <div className="px-6 pt-10 pb-2 lg:pb-10">
                      {products &&
                        products.map(
                          ({
                            productId,
                            quantity,
                            estimatedDeliveryTimeMs,
                            product,
                          }) => {
                            return (
                              <div
                                className="grid grid-cols-1 sm:grid-cols-[110px_1fr] lg:grid-cols-[110px_1fr_220px] gap-x-9 gap-y-3 sm:gap-y-3 lg:gap-y-8 items-center"
                                key={productId}
                              >
                                <div className="text-center mb-6 sm:mb-0">
                                  <img
                                    className="max-w-full max-h-28 mx-auto"
                                    src={product.image}
                                    alt="Product Image"
                                  />
                                </div>

                                <div>
                                  <div className="font-bold mb-1 sm:mb-2.5">
                                    {product.name}
                                  </div>

                                  <div className="mb-1">
                                    Arriving on:{" "}
                                    {formatDateMMMMDD(estimatedDeliveryTimeMs)}
                                  </div>
                                  <div className="mb-2 sm:mb-4">
                                    Quantity: {quantity}
                                  </div>

                                  <button className="text-sm w-full sm:w-36 h-9 rounded-sm flex items-center justify-center text-white bg-green-700 border border-transparent cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none mb-0 sm:mb-1">
                                    <img
                                      className="w-5 mr-2.5"
                                      src="images/icons/buy-again.png"
                                      alt=""
                                    />
                                    <span>Add to Cart</span>
                                  </button>
                                </div>

                                <div className="self-start sm:col-start-2 lg:col-auto mb-5 sm:mb-6 lg:mb-0">
                                  <Link to="/tracking">
                                    <button className="w-full sm:w-36 lg:w-full text-sm p-2 sm:py-2 sm:px-3 text-gray-800 bg-white border border-gray-300 rounded-sm cursor-pointer shadow-sm hover:bg-gray-50 active:bg-gray-100 active:shadow-none">
                                      Track package
                                    </button>
                                  </Link>
                                </div>
                              </div>
                            );
                          },
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Orders;
