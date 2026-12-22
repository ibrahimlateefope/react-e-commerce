import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import { Link, useParams } from "react-router";
import { fetchTracking } from "../services/trackingServices";
import { formatDate } from "../helper/formatDate";
const Tracking = () => {
  const { orderId, productId } = useParams();
  const [trackOrder, setTrackOrder] = useState(null);
  const [trackloading, setTrackloading] = useState(true);
  const [trackProduct, setTrackProduct] = useState(null);
  useEffect(() => {
    const getTrackProduct = () => {
      if (trackOrder && !trackloading) {
        const trackProductObj = trackOrder.products.find(
          (item) => item.productId === productId,
        );
        setTrackProduct(trackProductObj);
        console.log(trackProduct);
      }
    };
    getTrackProduct();
  }, [trackOrder]);

  useEffect(() => {
    const loadTracking = async () => {
      try {
        const response = await fetchTracking(orderId);
        setTrackOrder(response);
      } catch (err) {
        console.error(err);
      } finally {
        setTrackloading(false);
      }
    };
    loadTracking();
  }, [orderId]);
  let isPreparing;
  let isShipped;
  let isDelivered;
  let deliveryPercent;
  if (trackOrder && !trackloading && trackProduct) {
    const totalDeliveryTimeMs =
      trackProduct.estimatedDeliveryTimeMs - trackOrder.orderTimeMs;
    const timePassed = Date.now() - trackOrder.orderTimeMs;
    deliveryPercent = (timePassed / totalDeliveryTimeMs) * 100;
    deliveryPercent =
      deliveryPercent > 100 ? 100 : deliveryPercent <= 0 ? 0 : deliveryPercent;
    isPreparing = deliveryPercent < 33;
    isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    isDelivered = deliveryPercent >= 100;
  }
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
          {trackOrder && !trackloading && trackProduct && (
            <>
              <div className="text-2xl font-bold mb-2.5">
                {isDelivered ? "Delivered on" : "Arriving on"}{" "}
                {formatDate(trackProduct.estimatedDeliveryTimeMs)}
              </div>

              <div className="mb-0.75">{trackProduct.product.name}</div>

              <div className="mb-0.75">Quantity: {trackProduct.quantity}</div>

              <img
                className="max-w-37.5 max-h-37.5 mt-6.25 mb-12.5"
                src={`/${trackProduct.product.image}`}
              />

              <div className="flex flex-col sm:flex-row justify-between text-base sm:text-xl font-medium mb-3.75">
                <div
                  className={`mb-0.75 sm:mb-0 progress-label ${isPreparing ? "current-status" : ""}`}
                >
                  Preparing
                </div>
                <div
                  className={`mb-0.75 sm:mb-0 progress-label ${isShipped ? "current-status" : ""}`}
                >
                  Shipped
                </div>
                <div
                  className={`mb-0.75 sm:mb-0 progress-label ${isDelivered ? "current-status" : ""}`}
                >
                  Delivered
                </div>
              </div>
              <div className="h-6.25 w-full border border-gray-300 rounded-full overflow-hidden">
                {/* Apply the calculated width here */}
                <div
                  className="h-full bg-green-700 rounded-full"
                  style={{ width: `${deliveryPercent}%` }}
                ></div>
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default Tracking;
