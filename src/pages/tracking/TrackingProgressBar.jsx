import React from "react";

const TrackingProgressBar = ({ isPreparing, isShipped, isDelivered, deliveryPercent }) => {
  return (
    <>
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
  );
};

export default TrackingProgressBar;
