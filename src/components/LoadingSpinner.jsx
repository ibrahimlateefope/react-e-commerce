import React from "react";

const LoadingSpinner = ({ label }) => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[70vh] gap-3">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-green-200"></div>
        <div className="absolute inset-0 rounded-full border-4 border-green-700 border-t-transparent animate-spin"></div>
      </div>
      <p className="text-gray-500 text-sm font-medium tracking-wide">
        {label}
      </p>
    </div>
  );
};

export default LoadingSpinner;
