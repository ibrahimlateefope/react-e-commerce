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
