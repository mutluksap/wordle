import type { FC } from "react";
import Header from "@components/Header.tsx";

const App: FC = () => {
  return (
    <>
      <div className="h-full container mx-auto">
        <Header />
      </div>
    </>
  );
};

export default App;
