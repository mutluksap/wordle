import type { FC } from "react";
import classNames from "classnames";
import { KEYBOARD_ROWS } from "../utils/constants.ts";
import { useAppDispatch, useAppSelector } from "../hooks";
import {
  removeLastLetter,
  submitGuess,
  updateGuessedWords,
} from "../redux/reducers/WordSlice.ts";

const KeyBoard: FC = () => {
  const dispatch = useAppDispatch();
  const handleKeyClick = (key: string) => {
    dispatch(updateGuessedWords(key));
  };

  const letterStatuses = useAppSelector((state) => state.word.letterStatuses);
  return (
    <footer className="flex flex-col gap-2 w-full p-2">
      {KEYBOARD_ROWS.map((row, i) => (
        <div key={i} className="flex gap-1 justify-center w-full">
          {row.map((key) => {
            return (
              <button
                onClick={() => {
                  if (key === "del") {
                    dispatch(removeLastLetter());
                  } else if (key === "enter") {
                    dispatch(submitGuess());
                  } else {
                    handleKeyClick(key);
                  }
                }}
                key={key}
                className={classNames(
                  `uppercase text-neutral-100 font-bold rounded cursor-pointer
                          flex items-center justify-center py-3 sm:py-4
                          flex-1 basis-0 transition select-none
`,
                  {
                    "flex-[2]": key === "enter" || key === "del",
                    "bg-zinc-600 dark:bg-gray-700":
                      letterStatuses[key.toUpperCase()] === "absent",
                    "bg-yellow-600":
                      letterStatuses[key.toUpperCase()] === "present",
                    "bg-green-700":
                      letterStatuses[key.toUpperCase()] === "correct",
                    "bg-zinc-800 hover:bg-zinc-900 dark:bg-zinc-500 dark:hover:bg-zinc-600 active:bg-zinc-700":
                      !letterStatuses[key.toUpperCase()],
                  },
                )}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </footer>
  );
};

export default KeyBoard;
