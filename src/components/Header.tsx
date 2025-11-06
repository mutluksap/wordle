import AppLogo from "../assets/logo.png";
import {
  RiBarChartFill,
  RiInformation2Fill,
  RiSettings4Fill,
} from "react-icons/ri";
import type { FC } from "react";

const Header: FC = () => {
  return (
    <header className="flex items-center justify-between w-full p-4">
      <div className="flex-[1_1_0] flex justify-start">
        <img className="w-8" src={AppLogo} alt="Logo" />
      </div>
      <h1 className="uppercase text-stone-200 font-bold text-2xl text-center">
        wordle
      </h1>
      <div className="flex-[1_1_0] flex justify-end gap-2 text-stone-300">
        <button className="cursor-pointer">
          <RiInformation2Fill size={20} />
        </button>
        <button className="cursor-pointer">
          <RiBarChartFill size={20} />
        </button>
        <button className="cursor-pointer">
          <RiSettings4Fill size={20} />
        </button>
      </div>
    </header>
  );
};
export default Header;
