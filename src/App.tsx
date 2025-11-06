import type { FC } from "react";
import Header from "@components/Header.tsx";
import KeyBoard from "@components/KeyBoard.tsx";

const App: FC = () => {
  return (
    <>
      <div className="h-full bg-[url(/cover.jpg)] bg-cover flex justify-center items-center">
        <div className="container max-w-lg mx-auto h-full flex flex-col justify-between md:h-[750px]">
          <Header />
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
          <KeyBoard />
        </div>
      </div>
    </>
  );
};

export default App;
