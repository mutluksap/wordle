import type { FC } from "react";
import { RiInformation2Line, RiListSettingsFill } from "react-icons/ri";

const Header: FC = () => (
  <header className="flex justify-between items-center py-4 border-b border-b-amber-400 mb-4 px-2 text-white">
    <button className="cursor-pointer">
      <RiInformation2Line className="text-xl" />
    </button>
    <h1 className="text-2xl font-bold">WORDLE</h1>
    <button className="cursor-pointer">
      <RiListSettingsFill className="text-xl" />
    </button>
  </header>
);

export default Header;
