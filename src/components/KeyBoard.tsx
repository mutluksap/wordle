import { type FC, useCallback, useEffect, useRef } from "react";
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
  const footerRef = useRef<HTMLElement>(null);
  const letterStatuses = useAppSelector((state) => state.word.letterStatuses);
  const gameStatus = useAppSelector((state) => state.word.gameStatus);
  const isModalOpen = useAppSelector((state) =>
    Object.values(state.modal).some(Boolean),
  );

  const handleKey = useCallback(
    (key: string) => {
      if (gameStatus !== "playing") return;

      if (key === "del") {
        dispatch(removeLastLetter());
      } else if (key === "enter") {
        dispatch(submitGuess());
      } else {
        dispatch(updateGuessedWords(key));
      }
    },
    [dispatch, gameStatus],
  );

  useEffect(() => {
    if (isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const key =
        event.key === "Backspace" ? "del" : event.key.toLocaleLowerCase("tr");
      if (!KEYBOARD_ROWS.some((row) => row.includes(key))) return;

      // Let Enter activate a focused button outside the on-screen keyboard.
      if (
        key === "enter" &&
        event.target instanceof HTMLButtonElement &&
        !footerRef.current?.contains(event.target)
      ) {
        return;
      }

      // Otherwise Enter would also click the last on-screen key that was used.
      event.preventDefault();
      handleKey(key);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKey, isModalOpen]);

  return (
    <footer ref={footerRef} className="flex flex-col gap-2 w-full p-2">
      {KEYBOARD_ROWS.map((row, i) => (
        <div key={i} className="flex gap-1 justify-center w-full">
          {row.map((key) => {
            const status = letterStatuses[key.toLocaleUpperCase("tr")];
            return (
              <button
                onClick={() => handleKey(key)}
                key={key}
                className={classNames(
                  `uppercase text-neutral-100 font-bold rounded cursor-pointer
                          flex items-center justify-center py-3 sm:py-4
                          flex-1 basis-0 transition select-none
`,
                  {
                    "flex-[2]": key === "enter" || key === "del",
                    "bg-zinc-600 dark:bg-gray-700": status === "absent",
                    "bg-yellow-600": status === "present",
                    "bg-green-700": status === "correct",
                    "bg-zinc-800 hover:bg-zinc-900 dark:bg-zinc-500 dark:hover:bg-zinc-600 active:bg-zinc-700":
                      !status,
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
