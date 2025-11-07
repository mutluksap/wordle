import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type LetterStatus = "correct" | "present" | "absent" | "unused";

type WordState = {
  targetWord: string;
  guessedWords: string[][];
  currentRow: number;
  letterStatuses: Record<string, LetterStatus>;
  gameStatus: "playing" | "won" | "lost";
};
const initialState: WordState = {
  targetWord: "kalem",
  guessedWords: Array(6).fill(Array(5).fill("")),
  currentRow: 0,
  letterStatuses: {},
  gameStatus: "playing",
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
      const guess = state.guessedWords[row].join("");

      if (guess.length < 5) return;

      if (guess === state.targetWord) {
        state.gameStatus = "won";
      } else if (row === 5) {
        state.gameStatus = "lost";
      } else {
        state.currentRow++;
      }
    },
  },
});

export const { updateGuessedWords, removeLastLetter, submitGuess } =
  WordSlice.actions;
export default WordSlice.reducer;
