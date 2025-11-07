import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getDailyWord } from "../../utils/helpers.ts";
import { WORDS } from "../../utils/constants.ts";

type LetterStatus = "correct" | "present" | "absent" | "unused";

type WordState = {
  targetWord: string;
  guessedWords: string[][];
  currentRow: number;
  letterStatuses: Record<string, LetterStatus>;
  gameStatus: "playing" | "won" | "lost";
  errors: {
    insufficientLetters: boolean;
    invalidWord: boolean;
  };
};
const initialState: WordState = {
  targetWord: getDailyWord(),
  guessedWords: Array(6).fill(Array(5).fill("")),
  currentRow: 0,
  letterStatuses: {},
  gameStatus: "playing",
  errors: {
    insufficientLetters: false,
    invalidWord: false,
  },
};

export const WordSlice = createSlice({
  name: "word",
  initialState,
  reducers: {
    updateGuessedWords: (state, action: PayloadAction<string>) => {
      const letter = action.payload;
      const row = state.currentRow;

      const col = state.guessedWords[row].findIndex((c) => c === "");
      if (col !== -1) {
        state.guessedWords[row][col] = letter;
      }
    },
    removeLastLetter: (state) => {
      const row = state.currentRow;
      const lastFilledIndex = [...state.guessedWords[row]]
        .reverse()
        .findIndex((c) => c !== "");
      if (lastFilledIndex !== -1) {
        const realIndex = 4 - lastFilledIndex;
        state.guessedWords[row][realIndex] = "";
      }
    },

    submitGuess: (state) => {
      const row = state.currentRow;
      const guess = state.guessedWords[row].join("").toUpperCase();
      const target = state.targetWord.toUpperCase();

      if (guess.length < 5) {
        state.errors.insufficientLetters = true;
        return;
      }

      if (!WORDS.includes(state.guessedWords[row].join(""))) {
        state.errors.invalidWord = true;
        return;
      }

      // 🎨 Her harf için durum hesapla
      guess.split("").forEach((letter, index) => {
        const upperLetter = letter.toUpperCase();

        // Eğer kelimede yoksa
        if (!target.includes(upperLetter)) {
          state.letterStatuses[upperLetter] = "absent";
        }
        // Eğer doğru yerdeyse
        else if (target[index] === upperLetter) {
          state.letterStatuses[upperLetter] = "correct";
        }
        // Kelimede var ama yanlış yerdeyse
        else {
          // Daha önce correct olarak işaretlenmemişse sarı yap
          if (state.letterStatuses[upperLetter] !== "correct") {
            state.letterStatuses[upperLetter] = "present";
          }
        }
      });

      // 🏆 Oyun sonucu kontrolü
      if (guess === target) {
        state.gameStatus = "won";
      } else if (row === 5) {
        state.gameStatus = "lost";
      } else {
        state.currentRow++;
      }
    },
    resetErrors: (state) => {
      state.errors = {
        insufficientLetters: false,
        invalidWord: false,
      };
    },
  },
});

export const {
  updateGuessedWords,
  removeLastLetter,
  submitGuess,
  resetErrors,
} = WordSlice.actions;
export default WordSlice.reducer;
