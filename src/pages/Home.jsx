import React from 'react';
import Header from "../components/Header";
import { products } from "../data/products.js";

const Home = () => {
  return (
    <>
      <Header />

      <main className="mt-14">
        <section className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
          {products.map(({ id, image, name, rating, priceCents, keywords }) => {
            return (
              <div
                className={`flex flex-col pt-10 p-6.25 border-r border-b ${products.length===1?`max-w-1/2`:`max-w-160`}`}
                key={id}
              >
                <div className="flex justify-center items-center h-45 mb-5">
                  <img
                    className="max-w-full max-h-full rounded-sm"
                    src={image}
                  />
                </div>

                <div className="line-clamp-2 min-h-10 mb-1.25 py-1 font-semibold">
                  {name}
                </div>

                <div className="flex items-center mb-2.5">
                  <img
                    className="w-25 mr-1.5"
                    src="images/ratings/rating-{rating.stars*10}.png"
                  />
                  <div className="text-green-800 mt-0.75 cursor-auto">
                    {rating.count}
                  </div>
                </div>

                <div className="font-bold mb-2.5">
                  ${(priceCents / 100).toFixed(2)}
                </div>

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
                  <img
                    src="images/icons/checkmark.png"
                    className="h-4.75 mr-1.5"
                  />
                  Added
                </div>

                <button className="w-full h-8.25 p-2 mt-px text-white bg-[#198754] border border-transparent rounded-[5px] cursor-pointer shadow-[0_2px_5px_rgba(220,220,220,0.5)] hover:bg-[rgba(25,135,84,0.75)] active:bg-[rgba(25,135,84,0.5)] active:shadow-none">
                  Add to Cart
                </button>
              </div>
            );
          })}
        </section>
      </main>
    </>
  );
};

export default Home;
