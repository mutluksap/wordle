import type { FC } from "react";
import Header from "@components/Header.tsx";
import KeyBoard from "@components/KeyBoard.tsx";
import Modal from "@components/Modal";
import { useAppSelector } from "./hooks";

const App: FC = () => {
  const { guessedWords } = useAppSelector((state) => state.word);
  // @ts-ignore
  return (
    <>
      <div className="h-full bg-[url(/cover.jpg)] bg-cover flex justify-center items-center">
        <div className="container max-w-lg mx-auto h-full flex flex-col justify-between ">
          <Header />
          <main className="flex items-center justify-center flex-col">
            <div className="flex flex-col gap-2">
              {guessedWords.map((words, i) => (
                <div key={i} className="flex gap-3">
                  {words.map((word, j) => (
                    <p
                      key={j}
                      className="border border-neutral-500 p-7 text-white w-14 h-14 flex items-center justify-center uppercase font-bold text-3xl"
                    >
                      {word}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </main>
          <KeyBoard />
          <Modal />
        </div>
      </div>
    </>
  );
};

export default App;
