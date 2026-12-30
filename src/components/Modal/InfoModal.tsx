import type { FC } from "react";
import { RiCloseCircleFill } from "react-icons/ri";
import { useAppDispatch } from "../../hooks";
import { modalUpdate } from "../../redux/reducers/ModalSlice.ts";

const InfoModal: FC = () => {
  const dispatch = useAppDispatch();
  return (
    <div className="fixed top-0 left-0 bg-white dark:bg-black w-full h-full">
      <div className="flex items-center p-4">
        <div className="flex-1" />
        <div className="flex-1 text-center uppercase text-zinc-800 dark:text-white font-bold whitespace-nowrap">
          nasıl oynanır
        </div>
        <button
          onClick={() => dispatch(modalUpdate({ infoModal: false }))}
          className="flex-1 flex justify-end text-zinc-800 dark:text-stone-300 cursor-pointer"
        >
          <RiCloseCircleFill size={30} />
        </button>
      </div>
      <div className="text-zinc-800 dark:text-white max-w-sm mx-auto px-4">
        <p className="text-sm my-2">
          <b>WORDLE'i 6</b> denemede bulun.
        </p>
        <p className="text-sm my-2">
          Her tahmin 5 harfli doğru bir kelime olmalıdır. Göndermek için enter'a
          basın.
        </p>
        <p className="text-sm my-2 border-b pb-4 border-b-neutral-600">
          Her tahminden sonra kutucukların renkleri tahmininizin yakınlığına
          göre değişecektir.
        </p>
        <p className="text-sm my-3 pb-2 font-bold">Örnekler</p>
        <div className="flex gap-1">
          <p className="border-2 text-white border-green-700 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black bg-green-700">
            A
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            B
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            O
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            N
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            E
          </p>
        </div>
        <p className="my-2 pb-4 text-sm">
          <b>A</b> harfi kelimede var ve doğru yerde.
        </p>
        <div className="flex gap-1">
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            G
          </p>
          <p className="border-2 text-white border-yellow-600 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black bg-yellow-600">
            İ
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            Z
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            E
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            M
          </p>
        </div>
        <p className="my-2 pb-4 text-sm">
          <b>İ</b> harfi kelimede var fakat yanlış yerde.
        </p>
        <div className="flex gap-1">
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            F
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            A
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            L
          </p>
          <p className="border-2 dark:text-white text-zinc-800 border-zinc-800 dark:border-neutral-500 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black">
            E
          </p>
          <p className="border-2 text-white border-zinc-600 bg-zinc-600 dark:border-gray-700 dark:bg-gray-700 uppercase text-3xl w-10 h-10 flex items-center justify-center font-black ">
            Z
          </p>
        </div>
        <p className="my-2 text-sm pb-4 border-b border-b-neutral-600">
          <b>Z</b> harfi kelimede yok.
        </p>
        <p className="text-sm font-bold">Her saat yeni bir WORDLE gelir!</p>
      </div>
    </div>
  );
};

export default InfoModal;
