import React from 'react';

export default function ServicesInstruments() {
  return (
    <section className="w-full bg-[#0E0E0E] text-white py-16">
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Side – Video Block */}
        <div className="relative">
          {/* Background rounded shape */}
          <div className="absolute -top-10 -left-10 w-72 h-40 bg-[#A45A1C] rounded-tr-[120px] z-0"></div>

          <div className="relative z-10">
            {/* <iframe
              className="w-full h-72 rounded-lg"
              src="https://www.youtube.com/embed/NqtE8s-Uq5E"
              title="YouTube video player"
              allowFullScreen
            ></iframe> */}
            <iframe
              className="w-full h-72"
              src="https://www.youtube.com/embed/qkKT2s-8rWo?si=nZwOu_GZtwIddGlN&amp;start=5"
              title="YouTube video player"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
        </div>
        {/* Right Side – Content */}
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-semibold leading-snug">
            У НАС ШИРОКИЙ ВЫБОР <br /> ИНСТРУМЕНТОВ
          </h2>

          {/* List */}
          <ul className="space-y-2 text-[18px]">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#A45A1C] rounded-full"></span>
              Акустические
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#A45A1C] rounded-full"></span>
              Трансаукустические
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#A45A1C] rounded-full"></span>
              Электроакустические
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#A45A1C] rounded-full"></span>
              Классические
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#A45A1C] rounded-full"></span>
              Тревел-гитары
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#A45A1C] rounded-full"></span>
              Электрогитары
            </li>
          </ul>

          {/* Description text */}
          <p className="text-gray-300 leading-relaxed text-[15px]">
            Хорошая акустическая гитара — верный путь к правильному освоению
            инструмента...
          </p>
        </div>
      </div>
      <p className="container max-w-7xl mx-auto text-gray-500">
        Хорошая акустическая гитара – верный путь к правильному восприятию нот,
        а значит, она способна ускорить процесс обучения игры на музыкальном
        инструменте. Компания Guitar Lavka предлагает купить акустическую гитару
        с доставкой от ведущих производителей – Cort, Enya и Sigma Guitars.
        Каждая гитара акустическая, цена на которую меньше 5000 рублей (дешевые
        модели), часто искажают качество звука при игре, что затрудняет
        обучение, однако это не означает, что невозможно найти недорогую гитару
        в интернет- магазине Guitar Lavka. В акаталоге имеется базовая
        «акустика» (бюджетные модели) стоимостью до 10000 рублей. Такие модели
        лишены дополнительного лоска, но самое главное – они не искажают звук и
        способны правильно научить слушать ритм, ноты и такты при обучении.
      </p>
    </section>
  );
}
