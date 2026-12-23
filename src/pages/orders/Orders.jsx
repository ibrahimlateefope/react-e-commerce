import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import { fetchOrders } from "../../services/orderServices";
import OrderCard from "./OrderCard";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await fetchOrders();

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
              {orders.map((order) => (
                <OrderCard key={order.id} {...order} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Orders;
