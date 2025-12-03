// ProductSection.jsx
import React, { useEffect, useState } from 'react';

export default function ProductSection() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=4')
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-black text-white">
      {/* Header */}
      <h1 className="text-3xl text-white max-w-2xl mx-auto pt-10 font-bold  text-center border-b-2 border-yellow-500 pb-4 mb-6">
        Популярные товары
      </h1>
      <div className="max-w-7xl mx-auto p-4 text-white">
        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#3B3A40] text-white shadow-lg rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative w-full pt-[100%]">
                {/* 1:1 mask */}
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 ">
                <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
                <p className="text-white text-sm flex-1">
                  {product.description}
                </p>
                <p className="mt-4 font-bold text-blue-600">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
