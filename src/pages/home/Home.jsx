import React from "react";
import Header from "../../components/Header";
import fetchProducts from "../../services/productServices";
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { useCart } from "../../context/CartContext";
const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { loadCart } = useCart();
  useEffect(() => {
    const loadProducts = async () => {
      try {
        await fetchProducts(setProducts);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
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
        ) : error ? (
          <div className="text-center mt-20 text-red-600">
            <p>{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center mt-20 text-gray-500">
            <p>No products available.</p>
          </div>
        ) : (
          <section className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
            {products.map((product) => {
              return (
                <ProductCard
                  key={product.id}
                  {...product}
                  isSingleProduct={products.length === 1}
                  loadCart={loadCart}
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
