import {
  RiBarChartFill,
  RiInformation2Fill,
  RiSettings4Fill,
} from "react-icons/ri";
import type { FC } from "react";
import { useAppDispatch } from "../hooks";
import { modalUpdate } from "../redux/reducers/ModalSlice.ts";

const Header: FC = () => {
  const dispatch = useAppDispatch();
  return (
    <header className="flex items-center justify-between w-full p-4">
      <div className="flex-[1_1_0] flex justify-start">
        <img className="w-8" src="./logo.png" alt="Logo" />
      </div>
      <h1 className="uppercase text-zinc-800 dark:text-stone-200 font-bold text-2xl text-center select-none">
        wordle
      </h1>
      <div className="flex-[1_1_0] flex justify-end gap-2 text-zinc-800 dark:text-stone-300">
        <button
          onClick={() => dispatch(modalUpdate({ infoModal: true }))}
          className="cursor-pointer"
        >
          <RiInformation2Fill size={20} />
        </button>
        <button
          //onClick={() => dispatch(modalUpdate({ statsModal: true }))}
          className="cursor-pointer"
        >
          <RiBarChartFill size={20} />
        </button>
        <button
          onClick={() => dispatch(modalUpdate({ settingsModal: true }))}
          className="cursor-pointer"
        >
          <RiSettings4Fill size={20} />
        </button>
      </div>
    </header>
  );
};
export default Header;
