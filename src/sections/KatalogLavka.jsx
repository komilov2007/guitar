import { memo } from 'react';
import Lavka from '../img/lavka.png';
import { FaTelegramPlane } from 'react-icons/fa';
const KatalogLavka = () => {
  return (
    <div className="relative">
      <img src={Lavka} alt="" className="mt-20 realative" />
      <div className="absolute bottom-20 left-200 bg-[#FCF7F2] rounded-[30px] flex flex-col items-center">
        <p className="text-[18px]">ВСТУПАЙ В КЛУБ </p>
        <h1 className="text-yellow-600 text-[48px] mt-[-15px]">GUITAR LAVKA</h1>
        <p className="text-[#BFB9B1] text-[14px] mt-[-10px] mb-5">
          Полезные письма об инструментах и мероприятиях
        </p>
        <div className="flex gap-4 w-[620px] ">
          <input
            type="text"
            placeholder="Ваш email ..."
            className="bg-[#F2EAE0] px-5 ml-5 w-full h-[43px] rounded-[5px]"
          />
          <button className="w-[77px] h-[43px] bg-yellow-500 mr-5 rounded-[5px] flex ">
            <FaTelegramPlane className="w-8 h-8 ml-3 mt-1 " />
          </button>
        </div>
        <p className="text-[14px] text-gray-400 mb-5">
          Я даю согласие на обработку своих персональных данных
        </p>
      </div>
    </div>
  );
};

export default memo(KatalogLavka);
