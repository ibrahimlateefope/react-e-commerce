import React from "react";
import { formatDate } from "../../helper/formatDate";

const TrackingInfo = ({ isDelivered, estimatedDeliveryTimeMs, name, quantity, image }) => {
  return (
    <>
      <div className="text-2xl font-bold mb-2.5">
        {isDelivered ? "Delivered on" : "Arriving on"}{" "}
        {formatDate(estimatedDeliveryTimeMs)}
      </div>

      <div className="mb-0.75">{name}</div>

      <div className="mb-0.75">Quantity: {quantity}</div>

      <img
        className="max-w-37.5 max-h-37.5 mt-6.25 mb-12.5"
        src={`/${image}`}
      />
    </>
  );
};

export default TrackingInfo;
