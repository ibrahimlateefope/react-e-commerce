import React from "react";
import Header from "../components/Header";
import fetchProducts from "../services/productServices";
import { useState, useEffect } from "react";
import { formatCurrency } from "../helper/formatCurrency";
const ProductCard = ({
  id,
  image,
  name,
  rating,
  priceCents,
  keywords,
  isSingleProduct,
}) => {
  return (
    <div
      className={`flex flex-col pt-10 px-6.25 pb-6.25 border-r border-b border-gray-200 ${isSingleProduct ? "max-w-1/2" : "max-w-160"}`}
    >
      <div className="flex justify-center items-center h-45 mb-5">
        <img className="max-w-full max-h-full rounded-sm" src={image} />
      </div>

      <div className="line-clamp-2 mi-h-10 mb-1.25 py-1 font-semibold">
        {name}
      </div>

      <div className="flex items-center mb-2.5">
        <img
          className="w-25 mr-1.5"
          src={`images/ratings/rating-${rating.stars * 10}.png`}
        />
        <div className="text-green-800 mt-0.75 cursor-auto">{rating.count}</div>
      </div>

      <div className="font-bold mb-2.5">${formatCurrency(priceCents)}</div>

      <div className="mb-4.25">
        <select>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="flex-1"></div>

      <div className="flex items-center mb-2 text-green-800 opacity-100 text-base">
        <img src="images/icons/checkmark.png" className="h-4.75 mr-1.5" />
        Added
      </div>

      <button className="w-full h-8.25 p-2 mt-px text-white bg-green-700 border border-transparent rounded-sm cursor-pointer shadow-sm hover:bg-green-700/75 active:bg-green-700/50 active:shadow-none">
        Add to Cart
      </button>
    </div>
  );
};
const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      await fetchProducts(setProducts);
      setLoading(false);
    };
    loadProducts();
  }, []);

  return (
    <>
      <Header />

      <main className="mt-14 sm:mt-24">
        {loading ? (
          <div className="flex flex-col justify-center items-center min-h-[70vh] gap-3">
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 rounded-full border-4 border-green-200"></div>
              <div className="absolute inset-0 rounded-full border-4 border-green-700 border-t-transparent animate-spin"></div>
            </div>
            <p className="text-gray-500 text-sm font-medium tracking-wide">
              Loading products...
            </p>
          </div>
        ) : (
          <section className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
            {products.map((product) => {
              return (
                <ProductCard
                  key={product.id}
                  {...product}
                  isSingleProduct={products.length === 1}
                />
              );
            })}
          </section>
        )}
      </main>
    </>
  );
};

export default Home;
