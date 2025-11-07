import type { FC } from "react";
import classNames from "classnames";
import { KEYBOARD_ROWS } from "../utils/constants.ts";
import { useAppDispatch } from "../hooks";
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

  return (
    <footer className="flex flex-col gap-2 w-full p-2">
      {KEYBOARD_ROWS.map((row, i) => (
        <div key={i} className="flex gap-1 justify-center w-full">
          {row.map((key) => (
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
                `uppercase bg-zinc-500 text-neutral-100 font-bold rounded  cursor-pointer
                          flex items-center justify-center py-3 sm:py-4
                          flex-1 basis-0 hover:bg-zinc-600 active:bg-zinc-700 transition`,
                {
                  "flex-[1.5]": key === "enter" || key === "del",
                },
              )}
            >
              {key}
            </button>
          ))}
        </div>
      ))}
    </footer>
  );
};

export default KeyBoard;
