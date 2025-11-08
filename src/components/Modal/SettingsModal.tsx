import type { FC } from "react";
import { RiCloseCircleFill, RiExternalLinkLine } from "react-icons/ri";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { modalUpdate } from "../../redux/reducers/ModalSlice.ts";
import { toggleTheme } from "../../redux/reducers/SettingsSlice.ts";

const SettingsModal: FC = () => {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector((state) => state.settings);

  return (
    <div className="fixed top-0 left-0 bg-white dark:bg-black w-full h-full flex flex-col items-center">
      <div className="flex items-center p-4 w-full">
        <div className="flex-1" />
        <div className="flex-1 text-center uppercase text-zinc-800 dark:text-white font-bold">
          ayarlar
        </div>
        <button
          onClick={() => dispatch(modalUpdate({ settingsModal: false }))}
          className="flex-1 flex justify-end text-zinc-800 dark:text-stone-300 cursor-pointer"
        >
          <RiCloseCircleFill size={30} />
        </button>
      </div>
      <div className="flex-1 text-zinc-800 dark:text-white w-full md:max-w-md px-8 flex flex-col justify-between">
        <div>
          <div className="py-4 border-b border-b-neutral-600 flex justify-between items-center">
            <p className="text-xl font-medium">Koyu Tema</p>
            <label className="inline-flex items-center cursor-pointer">
              <input
                onChange={() => dispatch(toggleTheme())}
                type="checkbox"
                checked={theme === "dark"}
                className="sr-only peer"
              />
              <div
                className="relative w-11 h-6 bg-gray-300 rounded-full
  peer dark:bg-gray-700
  peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full
  peer-checked:after:border-white
  after:content-[''] after:absolute after:top-0.5 after:start-[2px]
  after:bg-white after:border-gray-300 after:border after:rounded-full
  after:h-5 after:w-5 after:transition-all dark:border-gray-600
  peer-checked:bg-green-700 dark:peer-checked:bg-green-700
  focus:outline-none peer-focus:outline-none peer-focus:ring-0"
              ></div>
            </label>
          </div>
          <div className="py-4 flex justify-between items-center">
            <p className="text-xl font-medium">Bana Ulaşın</p>
            <a
              target="_blank"
              href="https://mutlukasap.dev"
              className="underline font-medium flex gap-2 items-center"
            >
              <RiExternalLinkLine />
              mutlukasap.dev
            </a>
          </div>
        </div>
        <div className="text-center text-sm text-stone-400 p-2 inline underline">
          v1.1.0
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
