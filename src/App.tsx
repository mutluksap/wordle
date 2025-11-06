import type { FC } from "react";

import AppLogo from "./assets/logo.png";
import {
  RiBarChartFill,
  RiInformation2Fill,
  RiSettings4Fill,
} from "react-icons/ri";

const App: FC = () => {
  const keyboardRows: string[][] = [
    ["e", "r", "t", "y", "u", "ı", "o", "p", "ğ", "ü"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ş", "i"],
    ["enter", "z", "c", "v", "b", "n", "m", "ö", "ç", "del"],
  ];
  return (
    <>
      <div className="h-full bg-[url(/cover.jpg)] bg-cover flex justify-center items-center">
        <div className="container max-w-lg mx-auto h-full flex flex-col justify-between md:h-[750px]">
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
          <main className="flex items-center justify-center flex-col">
            <div className="flex flex-col gap-2">
              <div className="flex gap-3">
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
              </div>
              <div className="flex gap-3">
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
              </div>
              <div className="flex gap-3">
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
              </div>
              <div className="flex gap-3">
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
              </div>
              <div className="flex gap-3">
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
                <p className="border border-neutral-500 p-7"></p>
              </div>
            </div>
          </main>
          <footer className="flex flex-col gap-2 w-full p-2">
            {keyboardRows.map((row, i) => (
              <div key={i} className="flex gap-1 justify-center w-full">
                {row.map((key) => (
                  <button
                    key={key}
                    className={`uppercase bg-zinc-500 text-neutral-100 font-bold rounded  cursor-pointer
                          flex items-center justify-center py-3 sm:py-4
                          flex-1 basis-0
                          ${
                            key === "enter" || key === "del" ? "flex-[1.5]" : ""
                          }
                          hover:bg-zinc-600 active:bg-zinc-700 transition`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            ))}
          </footer>
        </div>
      </div>
    </>
  );
};

export default App;
