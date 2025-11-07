import type { FC } from "react";
import { RiCloseCircleFill } from "react-icons/ri";
import { useAppDispatch } from "../../hooks";
import { modalUpdate } from "../../redux/reducers/ModalSlice.ts";

const SettingsModal: FC = () => {
  const dispatch = useAppDispatch();
  return (
    <div className="fixed top-0 left-0 bg-black w-full h-full">
      <div className="flex items-center p-4">
        <div className="flex-1" />
        <div className="flex-1 text-center uppercase text-white font-bold">
          ayarlar
        </div>
        <button
          onClick={() => dispatch(modalUpdate({ settingsModal: false }))}
          className="flex-1 flex justify-end text-stone-300 cursor-pointer"
        >
          <RiCloseCircleFill size={30} />
        </button>
      </div>
      <div className="text-white max-w-sm mx-auto">
        <div className="py-4 border-b border-b-neutral-600 flex justify-between items-center">
          <p className="text-xl font-medium">Koyu Tema</p>
          <input type="checkbox" />
        </div>
        <div className="py-4 flex justify-between items-center">
          <p className="text-xl font-medium">Bize Ulaşın</p>
          <a
            target="_blank"
            href="https://mutlukasap.dev"
            className="underline"
          >
            mutlukasap.dev
          </a>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
