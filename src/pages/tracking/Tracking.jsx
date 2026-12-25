import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import { Link, useParams } from "react-router";
import { fetchTracking } from "../../services/trackingServices";
import TrackingInfo from "./TrackingInfo";
import TrackingProgressBar from "./TrackingProgressBar";

const Tracking = () => {
  const { orderId, productId } = useParams();
  const [trackOrder, setTrackOrder] = useState(null);
  const [trackloading, setTrackloading] = useState(true);
  const [error, setError] = useState(null);
  const [trackProduct, setTrackProduct] = useState(null);
  useEffect(() => {
    const getTrackProduct = () => {
      if (trackOrder && !trackloading) {
        const trackProductObj = trackOrder.products.find(
          (item) => item.productId === productId,
        );
        setTrackProduct(trackProductObj);
      }
    };
    getTrackProduct();
  }, [trackOrder, trackloading, productId]);

  useEffect(() => {
    const loadTracking = async () => {
      try {
        const response = await fetchTracking(orderId);
        setTrackOrder(response);
      } catch (err) {
        console.error(err);
        setError("Failed to load tracking information.");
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
          {trackloading && (
            <div className="flex flex-col justify-center items-center min-h-[50vh] gap-3">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-green-200"></div>
                <div className="absolute inset-0 rounded-full border-4 border-green-700 border-t-transparent animate-spin"></div>
              </div>
              <p className="text-gray-500 text-sm font-medium tracking-wide">
                Loading tracking...
              </p>
            </div>
          )}
          {!trackloading && error && (
            <div className="text-center mt-20 text-red-600">
              <p>{error}</p>
            </div>
          )}
          {!trackloading && !error && !trackProduct && (
            <div className="text-center mt-20 text-gray-500">
              <p>Tracking information not found.</p>
            </div>
          )}
          {!trackloading && !error && trackProduct && (
            <>
              <TrackingInfo
                isDelivered={isDelivered}
                estimatedDeliveryTimeMs={trackProduct.estimatedDeliveryTimeMs}
                name={trackProduct.product.name}
                quantity={trackProduct.quantity}
                image={trackProduct.product.image}
              />
              <TrackingProgressBar
                isPreparing={isPreparing}
                isShipped={isShipped}
                isDelivered={isDelivered}
                deliveryPercent={deliveryPercent}
              />
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default Tracking;
