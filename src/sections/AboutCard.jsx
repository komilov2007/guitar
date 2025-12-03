import React from 'react';
import { FaStar, FaRegHeart, FaHeart } from 'react-icons/fa';

export default function ProductCard() {
  const IMAGE = 'https://ik.imagekit.io/ikmedia/backlit.jpg';

  const data = [
    {
      image: IMAGE,
      gallery: [IMAGE, IMAGE, IMAGE, IMAGE],
      title: 'Joyo AC – 20',
      price: '23 890',
      status: 'в наличии',
      isAvailable: true,
      primary: true,
      isFavorite: true,
    },
    {
      image: IMAGE,
      gallery: [IMAGE, IMAGE, IMAGE, IMAGE],
      title: 'Joyo AC – 20',
      price: '24 890',
      status: 'под заказ',
      isAvailable: false,
      primary: false,
      isFavorite: false,
    },
    {
      image: IMAGE,
      gallery: [IMAGE, IMAGE, IMAGE, IMAGE],
      title: 'Joyo AC – 20',
      price: '24 890',
      status: 'в наличии',
      isAvailable: true,
      primary: false,
      isFavorite: false,
    },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto px-4 py-6">
      {data.map((item, index) => (
        <div
          key={index}
          className="w-full flex bg-[#2C2C2C] rounded-xl border border-[#3B3B3B] overflow-hidden"
        >
          {/* LEFT IMAGE */}
          <div className="relative">
            <img src={IMAGE} className="w-[346px] h-[340px] object-cover" />

            {/* Favorite Icon */}
            <button className="absolute top-4 right-4 text-white text-xl">
              {item.isFavorite ? (
                <FaHeart className="text-orange-400" />
              ) : (
                <FaRegHeart />
              )}
            </button>
          </div>

          {/* RIGHT CONTENT */}
          <div className="p-5 pb-6">
            <p className="text-sm text-gray-300">Комбоусилитель</p>

            <h2 className="text-xl font-semibold text-white mt-1">
              {item.title}
            </h2>

            <div className="text-[22px] font-bold text-white mt-2">
              ₽{item.price}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-[16px]" />
              ))}
            </div>

            {/* GALLERY */}
            <div className="flex items-center gap-2 mt-4">
              {[1, 2, 3, 4].map((_, i) => (
                <img
                  key={i}
                  src={IMAGE}
                  className="w-[74px] h-[74px] rounded-lg object-cover"
                />
              ))}
            </div>

            {/* STATUS */}
            <p
              className={`mt-3 text-sm ${
                item.isAvailable ? 'text-green-400' : 'text-orange-300'
              }`}
            >
              {item.status}
            </p>

            {/* BUTTONS */}
            <div className="mt-4 flex items-center gap-4">
              {item.primary ? (
                <button className="bg-[#E5A84C] hover:bg-[#d2973f] text-black px-6 py-2 rounded-md font-semibold">
                  ПЕРЕЙТИ В КОРЗИНУ
                </button>
              ) : (
                <button className="border border-gray-500 text-gray-200 px-6 py-2 rounded-md text-sm flex items-center gap-2">
                  <img src={IMAGE} className="w-5 h-5 object-cover rounded" />В
                  КОРЗИНУ
                </button>
              )}

              <button className="text-gray-400 text-sm hover:text-gray-200">
                Добавить в сравнение
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
