import { WORDS } from "./constants.ts";

export const getDailyWord = () => {
  const LS_WORD_KEY = "dailyWord";
  const LS_TIME_KEY = "dailyWordTime";

  const now = new Date().getTime();
  const storedWord = localStorage.getItem(LS_WORD_KEY);
  const storedTime = localStorage.getItem(LS_TIME_KEY);

  if (
    !storedWord ||
    !storedTime ||
    now - parseInt(storedTime) > 24 * 60 * 60 * 1000
  ) {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    localStorage.setItem(LS_WORD_KEY, randomWord);
    localStorage.setItem(LS_TIME_KEY, now.toString());
    return randomWord;
  }

  return storedWord;
};
