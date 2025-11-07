import type { FC } from "react";
import Header from "@components/Header.tsx";
import KeyBoard from "@components/KeyBoard.tsx";
import Modal from "@components/Modal";
import GameBoard from "@components/GameBoard.tsx";

const App: FC = () => {
  return (
    <>
      <div className="h-full bg-[url(/cover.jpg)] bg-cover flex justify-center items-center">
        <div className="container max-w-lg mx-auto h-full flex flex-col justify-between ">
          <Header />
          <GameBoard />
          <KeyBoard />
          <Modal />
        </div>
      </div>
    </>
  );
};

export default App;
