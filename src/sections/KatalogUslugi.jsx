import { memo } from 'react';
import Qol from '../img/411.png';
import Qol2 from '../img/qol2.png';
import Qol3 from '../img/qol3.png';
const KatalogUslugi = () => {
  return (
    <div className="bg-black">
      <h1 className="text-3xl bg-black text-white max-w-2xl mx-auto pt-10 font-bold  text-center border-b-2 border-yellow-500 pb-4 mb-6">
        Популярные товары
      </h1>
      <div className="flex gap-4 container max-w-5xl mx-auto">
        <div>
          <img src={Qol} alt="" />
        </div>
        <div>
          <img src={Qol2} alt="" />
        </div>
        <div>
          <img src={Qol3} alt="" />
        </div>
      </div>
    </div>
  );
};

export default memo(KatalogUslugi);
