import { useAppDispatch, useAppSelector } from "../hooks";
import { type FC, useEffect } from "react";
import classNames from "classnames";
import { toast } from "react-toastify";
import { resetErrors } from "../redux/reducers/WordSlice.ts";

const GameBoard: FC = () => {
  const dispatch = useAppDispatch();
  const { guessedWords } = useAppSelector((state) => state.word);
  const { insufficientLetters, invalidWord } = useAppSelector(
    (state) => state.word.errors,
  );
  const { targetWord, currentRow } = useAppSelector((state) => state.word);

  useEffect(() => {
    if (insufficientLetters) {
      toast.warn("Yeterli harf yok!");
      dispatch(resetErrors());
    }
    if (invalidWord) {
      toast.warn("Geçerli harf girin!");
      dispatch(resetErrors());
    }
  }, [insufficientLetters, invalidWord]);

  return (
    <main className="flex items-center justify-center flex-col">
      <div className="flex flex-col gap-2">
        {guessedWords.map((row, i) => (
          <div key={i} className="flex gap-3">
            {row.map((letter, j) => {
              const target = targetWord.toUpperCase();
              const upperLetter = letter.toUpperCase();

              let status: "correct" | "present" | "absent" | "unused" =
                "unused";
              if (i < currentRow) {
                if (target[j] === upperLetter) status = "correct";
                else if (target.includes(upperLetter)) status = "present";
                else status = "absent";
              }

              const animationClass = i === currentRow - 1 ? "flip" : "";

              return (
                <p
                  key={j}
                  className={classNames(
                    `border-2 p-7 text-white w-10 h-10 md:w-14 md:h-14 flex items-center justify-center uppercase font-bold text-3xl select-none`,
                    animationClass,
                    {
                      "bg-gray-700 border-gray-700": status === "absent",
                      "bg-yellow-600 border-yellow-600": status === "present",
                      "bg-green-700 border-green-700": status === "correct",
                      "border-zinc-500": status === "unused",
                    },
                  )}
                  style={{ animationDelay: `${j * 0.2}s` }}
                >
                  {letter}
                </p>
              );
            })}
          </div>
        ))}
      </div>
    </main>
  );
};

export default GameBoard;
