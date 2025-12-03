import React from 'react';

export default function ProductPage() {
  const IMAGE = 'https://ik.imagekit.io/ikmedia/backlit.jpg'; // shu yerga rasm linki qo‘yiladi

  return (
    <div className="min-h-screen bg-[#0c0c10] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-[90px_1fr_1fr] gap-10">
        {/* LEFT — vertical gallery */}
        <div className="hidden md:flex flex-col gap-4">
          {[1, 2, 3, 4].map((i) => (
            <img
              key={i}
              src={IMAGE}
              className="w-full h-24 object-cover rounded-lg border border-[#2b2b31] cursor-pointer"
              alt=""
            />
          ))}
        </div>

        {/* CENTER — main image */}
        <div className="flex items-start justify-center">
          <img
            src={IMAGE}
            alt="main"
            className="w-full h-[420px] object-cover rounded-lg border border-[#2b2b31]"
          />
        </div>

        {/* RIGHT — info panel */}
        <div>
          <p className="text-sm text-gray-400 mb-1">Комбоусилитель</p>
          <h1 className="text-2xl font-bold mb-4">Joyo AC – 20</h1>

          {/* Audio wave */}
          <div className="w-full">
            <img
              src={IMAGE}
              alt="wave"
              className="w-full h-20 object-cover rounded-lg border border-[#2a2a2e] mb-6"
            />
          </div>

          {/* Price */}
          <div className="text-3xl font-semibold mb-6">
            ₽24 890 <span className="text-base text-gray-400">в наличии</span>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="bg-[#ffe600] text-black px-6 py-3 rounded-md font-semibold">
              В КОРЗИНЕ
            </button>
            <button className="border border-[#ffe600] px-6 py-3 rounded-md font-semibold">
              КУПИТЬ В 1 КЛИК
            </button>
          </div>
        </div>
      </div>

      {/* Bottom tabs */}
      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex gap-10 border-b border-gray-700 pb-4 text-gray-400 text-sm">
          <button className="text-white">ОПИСАНИЕ</button>
          <button className="text-white">ХАРАКТЕРИСТИКИ</button>
          <button>ГАРАНТИЯ</button>
          <button>ДОСТАВКА И ОПЛАТА</button>
          <button>ВОЗВРАТ</button>
        </div>

        {/* Specs box */}
        <div className="mt-5 border border-gray-700 rounded-lg p-6 text-gray-300 leading-7">
          <ul>
            <li>• Мощность 20Вт</li>
            <li>• Два динамика диаметром в 5см</li>
            <li>• Входы: гитара, микрофон</li>
            <li>• Эквалайзер: Treble, Middle, Bass</li>
            <li>• Цифровые эффекты: Chorus, Delay</li>
            <li>• Максимальная задержка звука 500мс</li>
            <li>• Reverb</li>
            <li>• Регулятор громкости</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
