import { WORDS } from "./constants.ts";

const getTodayString = () => new Date().toISOString().split("T")[0];

function seededRandom(seed: number) {
  return Math.sin(seed) * 10000 - Math.floor(Math.sin(seed) * 10000);
}

function getDateSeed() {
  const today = getTodayString();
  return parseInt(today.replace(/-/g, ""), 10);
}

export function getDailyWord() {
  const seed = getDateSeed();
  const rand = seededRandom(seed);
  const index = Math.floor(rand * WORDS.length);
  return WORDS[index];
}
