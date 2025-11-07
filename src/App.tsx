import Header from "@components/Header";
import { type FC } from "react";
import GameBoard from "@components/GameBoard.tsx";
import KeyBoard from "@components/KeyBoard.tsx";
import Modal from "@components/Modal";
import { ToastContainer } from "react-toastify";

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
      <ToastContainer limit={1} autoClose={2000} />
    </>
  );
};

export default App;
