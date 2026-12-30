import { useAppDispatch, useAppSelector } from "../hooks";
import { type FC, useEffect, useState } from "react";
import classNames from "classnames";
import { toast } from "react-toastify";
import { resetErrors } from "../redux/reducers/WordSlice.ts";

const GameBoard: FC = () => {
  const dispatch = useAppDispatch();
  const { guessedWords, gameStatus, targetWord, currentRow } = useAppSelector(
    (state) => state.word,
  );
  const { insufficientLetters, invalidWord } = useAppSelector(
    (state) => state.word.errors,
  );

  const [revealedLetters, setRevealedLetters] = useState<
    Record<number, number[]>
  >({});

  const statusClass = {
    absent: "bg-zinc-600 border-zinc-600 text-white",
    present: "bg-yellow-600 border-yellow-600 text-white",
    correct: "bg-green-700 border-green-700 text-white",
    unused: "border-zinc-800 dark:border-zinc-500",
  };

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

  useEffect(() => {
    let revealRow: number | null = null;

    if (currentRow > 0) {
      revealRow = currentRow - 1;
    }

    if (gameStatus === "won" || gameStatus === "lost") {
      revealRow = currentRow; // son satır
    }

    if (revealRow !== null) {
      const letters = guessedWords[revealRow];
      if (!letters?.length) return;

      letters.forEach((_, j) => {
        setTimeout(() => {
          setRevealedLetters((prev) => ({
            ...prev,
            [revealRow!]: [...(prev[revealRow!] || []), j],
          }));
        }, j * 300);
      });

      const totalAnimationTime = letters.length * 300 + 600;
      setTimeout(() => {
        if (gameStatus === "lost") {
          toast.error(
            <span>
              Oyun bitti! Doğru kelime:{" "}
              <strong>{targetWord.toLocaleUpperCase("tr")}</strong>
            </span>,
            { autoClose: 5000 },
          );
        } else if (gameStatus === "won") {
          toast.success("Tebrikler! Kelimeyi doğru bildiniz!", {
            autoClose: 5000,
          });
        }
      }, totalAnimationTime);
    }
  }, [currentRow, gameStatus]);

  return (
    <main className="flex items-center justify-center flex-col">
      <div className="flex flex-col gap-1">
        {guessedWords.map((row, i) => (
          <div key={i} className="flex gap-1">
            {row.map((letter, j) => {
              const target = targetWord.toLocaleUpperCase("tr");
              const upperLetter = letter.toLocaleUpperCase("tr");

              let status: "correct" | "present" | "absent" | "unused" =
                "unused";

              if (revealedLetters[i]?.includes(j)) {
                if (target[j] === upperLetter) status = "correct";
                else if (target.includes(upperLetter)) status = "present";
                else status = "absent";
              }

              const animationClass = i === currentRow - 1 ? "flip" : ""; // CSS animasyonu

              return (
                <p
                  key={j}
                  className={classNames(
                    `border-2 dark:text-white w-14 h-14 md:w-16 md:h-16 flex items-center justify-center uppercase font-bold text-3xl select-none transition-colors duration-300`,
                    animationClass,
                    statusClass[status],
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
