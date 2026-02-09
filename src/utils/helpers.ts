import { WORDS } from "./constants.ts";

function seededRandom(seed: number) {
  return Math.sin(seed) * 10000 - Math.floor(Math.sin(seed) * 10000);
}

function getHourlySeed() {
  const now = new Date();
  const dateStr = now.toISOString().split("T")[0].replace(/-/g, "");
  const hour = now.getHours();
  return parseInt(dateStr + hour.toString().padStart(2, "0"), 10);
}

export function getDailyWord() {
  const seed = getHourlySeed();
  const rand = seededRandom(seed);
  const index = Math.floor(rand * WORDS.length);
  return WORDS[index];
}