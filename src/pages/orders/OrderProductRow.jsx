import React, { useState } from "react";
import { Link } from "react-router";
import { formatDateMMMMDD } from "../../helper/formatDate";
import { useCart } from "../../context/CartContext";

const OrderProductRow = ({ orderId, productId, quantity, estimatedDeliveryTimeMs, product }) => {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleAddToCart = async () => {
    setAdding(true);
    setError(null);
    setSuccess(null);
    try {
      await addToCart(productId, quantity);
      setSuccess("Added to cart!");
    } catch (error) {
      setError("Failed to add to cart");
    } finally {
      setAdding(false);
    }
  };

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

        <button 
          onClick={handleAddToCart}
          disabled={adding}
          className="text-sm w-full sm:w-36 h-9 rounded-sm flex items-center justify-center text-white bg-green-700 border border-transparent cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none mb-0 sm:mb-1"
        >
          <img
            className="w-5 mr-2.5"
            src="images/icons/buy-again.png"
            alt=""
          />
          <span>{adding ? "Adding..." : "Add to Cart"}</span>
        </button>
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        {success && <p className="text-green-600 text-sm mt-1">{success}</p>}
      </div>

      <div className="self-start sm:col-start-2 lg:col-auto mb-5 sm:mb-6 lg:mb-0">
        <Link to={`/tracking/${orderId}/${productId}`}>
          <button className="w-full sm:w-36 lg:w-full text-sm p-2 sm:py-2 sm:px-3 text-gray-800 bg-white border border-gray-300 rounded-sm cursor-pointer shadow-sm hover:bg-gray-50 active:bg-gray-100 active:shadow-none">
            Track package
          </button>
        </Link>
      </div>
    </div>
  );
};

export default OrderProductRow;
