# Turkish Wordle Clone

A Turkish version of the classic **Wordle** game — built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.  
Guess the hidden Turkish word in 6 tries! Letters change color to show how close your guess was.

![Game Preview](./public/preview.png)

---

## 🎮 Features

- 🇹🇷 100% Turkish word list
- 🎨 Smooth flip animations for each letter
- 🌙 Light / dark theme support
- 🧠 Daily word changes automatically at midnight
- 🔄 Random but synchronized word selection (same word for all players each day)
- 📱 Fully responsive layout
- ⚡ Built with modern stack: React + Vite + Tailwind CSS

---

## 🧩 How to Play

1. Guess the **5-letter Turkish word** within **6 attempts**.
2. After each guess:
    - 🟩 **Green** → Letter is correct and in the right place
    - 🟨 **Yellow** → Letter is in the word but wrong place
    - ⬛ **Gray** → Letter is not in the word
3. A new word appears every day at **00:00** (local time).

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/mutluksap/wordle.git
cd wordle
```
### 2. Install dependencies
```bash
yarn install
```
### 3. Run the development server
```bash
yarn run dev
```