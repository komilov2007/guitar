import { memo } from 'react';
import Hero1 from '../img/hero1.png';
import Guitars from '../img/guitars.png';
import Brand from '../img/brend.png';
const HeroKatalog = () => {
  return (
    <div className=" bg-black">
      <div className="container max-w-7xl mx-auto">
        <img src={Hero1} alt="" />
      </div>

      <div className="bg-yellow-500 relative mt-100 w-full h-[500px]">
        <img
          src={Guitars}
          alt=""
          className="absolute bottom-80 left-[20%]  container max-w-4xl mx-auto"
        />
        <img src={Brand} alt="" className="absolute bottom-0 left-[15%]" />
      </div>
    </div>
  );
};
export default memo(HeroKatalog);
