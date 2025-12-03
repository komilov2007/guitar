// Footer.jsx
import React from 'react';
import Logo from '../img/Logo.png';
import Tel from '../img/tel.png';

import {
  FaWhatsapp,
  FaTelegramPlane,
  FaVk,
  FaYoutube,
  FaInstagram,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0B0B0B] text-white px-6 md:px-20 py-10 flex flex-col md:flex-row justify-around">
      {/* Left Section */}
      <div className="md:w-1/3 mb-8 md:mb-0">
        <img src={Logo} alt="" />
        <p className="text-gray-400 text-sm mb-4">
          Мы работаем по всей России, поэтому можем сделать онлайн-показ
          инструмента и доставить его до вашей двери
        </p>
        <div className="mb-4">
          <p className="text-gray-400 text-sm">Остались вопросы?</p>
          <p className="text-white font-semibold text-lg">8 (800) 100-26-80</p>
        </div>
        <div className="mb-4">
          <p className="text-gray-400 text-sm">Ежедневно 10:00 - 20:00</p>
          <p className="text-gray-400 text-sm mb-5">info@guitarlavka.ru</p>
        </div>
        <div className="flex gap-4 text-2xl mb-4">
          <FaWhatsapp />
          <FaTelegramPlane />
          <FaVk />
          <FaYoutube />
          <FaInstagram />
        </div>
        <div className="flex gap-3 mt-4">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
            alt="Visa"
            className="h-6"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
            alt="Mastercard"
            className="h-6 color-white"
          />
        </div>
        <p className="text-gray-500 text-xs mt-36">
          © 2021 GuitarLavka – музыкальный магазин <br /> Политика
          конфиденциальности
        </p>
      </div>

      {/* Right Section */}
      <div className="flex flex-col gap-10">
        <div className="flex justify-between">
          <div className="">
            <b className="text-white font-bold mb-1">КАТАЛОГ</b>
            <ul className="space-y-1 text-[12px]">
              <li>Гитары</li>
              <li>Укулеле</li>
              <li>Аксессуары</li>
              <li>Струны</li>
            </ul>
          </div>
          <div>
            <b className="text-white font-semibold mb-1">СЕРВИС</b>
            <ul className="space-y-1 text-[12px]">
              <li>Оплата</li>
              <li>Гарантия</li>
              <li>Доставка</li>
            </ul>
          </div>
          <div>
            <b className="text-white font-semibold mb-1">УСЛУГИ</b>
            <ul className="space-y-1 text-[12px]">
              <li>Ремонт</li>
              <li>Онлайн подбор</li>
              <li>Обучение</li>
              <li>Комиссионка</li>
            </ul>
          </div>
        </div>
        <div className="">
          <img src={Tel} alt="" className="w-[343px] h-[642px]" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
