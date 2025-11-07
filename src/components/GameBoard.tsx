import { useAppSelector } from "../hooks";
import type { FC } from "react";
import classNames from "classnames";

const GameBoard: FC = () => {
  const { guessedWords } = useAppSelector((state) => state.word);
  const { letterStatuses } = useAppSelector((state) => state.word);
  return (
    <main className="flex items-center justify-center flex-col">
      <div className="flex flex-col gap-2">
        {guessedWords.map((words, i) => (
          <div key={i} className="flex gap-3">
            {words.map((word, j) => (
              <p
                key={j}
                className={classNames(
                  `border p-7 text-white w-14 h-14 flex items-center justify-center uppercase font-bold text-3xl`,
                  {
                    "bg-gray-700 border-gray-700":
                      letterStatuses[word.toUpperCase()] === "absent",
                    "bg-yellow-600 border-yellow-600":
                      letterStatuses[word.toUpperCase()] === "present",
                    "bg-green-700 border-green-700":
                      letterStatuses[word.toUpperCase()] === "correct",
                    " border-zinc-500 hover:bg-zinc-600 active:bg-zinc-700":
                      !letterStatuses[word.toUpperCase()],
                  },
                )}
              >
                {word}
              </p>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
};

export default GameBoard;
