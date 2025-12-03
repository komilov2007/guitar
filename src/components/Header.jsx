import { memo } from 'react';
import { Search, Heart, ShoppingCart } from 'lucide-react';
import Logo from '../img/logo.png';
import { NavLink } from 'react-router-dom';
const Header = () => {
  return (
    <header className="w-full container  bg-black text-white text-sm">
      {/* Top Bar */}
      <div className="w-full max-w-7xl mx-auto border-b mb-[-40px] border-gray-700 py-2 px-4 flex justify-between items-center">
        <div className="flex items-center gap-2 opacity-80">
          <span>Ваш город:</span>
          <span className="font-semibold">Самара</span>
        </div>

        <div className="flex items-center gap-4 opacity-80 text-xs">
          <span>📞 8 (800) 100 26 80</span>
          <span>ЕЖЕДНЕВНО 10:00–20:00</span>
        </div>
      </div>
      <div className="w-full max-w-7xl mx-auto mb-[-40px] flex justify-between items-center py-4 px-4">
        <img
          src={Logo}
          alt="Guitar Lavka Logo"
          className="w-[167px] object-contain"
        />
        <nav className="hidden md:flex gap-6 text-xs tracking-wide">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            КАТАЛОГ
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            УСЛУГИ
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            О НАС
          </NavLink>
          <NavLink
            to="/delivery"
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            ДОСТАВКА
          </NavLink>
          <NavLink
            to="/reviews"
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            ОТЗЫВЫ
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            <del>ОБУЧЕНИЕ</del>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            <del>КОНТАКТЫ</del>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? 'text-yellow-500 transition'
                : 'hover:text-yellow-500 transition'
            }
          >
            <del>ОПТ</del>
          </NavLink>
        </nav>
        {/* Icons */}
        <div className="flex items-center gap-6 text-white">
          <Search className="w-5 h-5 cursor-pointer hover:text-yellow-500 transition" />

          <div className="relative cursor-pointer">
            <Heart className="w-5 h-5 hover:text-yellow-500 transition" />
            <span className="absolute -top-2 -right-2 bg-yellow-600 text-black text-xs rounded-full px-1">
              1
            </span>
          </div>

          <div className="relative cursor-pointer">
            <ShoppingCart className="w-5 h-5 hover:text-yellow-500 transition" />
            <span className="absolute -top-2 -right-2 bg-yellow-600 text-black text-xs rounded-full px-1">
              1
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
