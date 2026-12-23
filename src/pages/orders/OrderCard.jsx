import React from "react";
import { formatDateMMMMDD } from "../../helper/formatDate";
import { formatCurrency } from "../../helper/formatCurrency";
import OrderProductRow from "./OrderProductRow";

const OrderCard = ({ id, orderTimeMs, totalCostCents, products }) => {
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
            (productData) => {
              return (
                <OrderProductRow
                  key={productData.productId}
                  orderId={id}
                  {...productData}
                />
              );
            },
          )}
      </div>
    </div>
  );
};

export default OrderCard;
