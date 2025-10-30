import React from "react";
import Random from "./component/Random";
import Tags from "./component/Tags";
import './index.css';

function App() {
  return (
    <div className="bg-blue-800 min-h-screen flex flex-col items-center text-center gap-10 py-10">
      <h1 className="bg-white text-black rounded-lg text-3xl font-bold px-8 py-3 shadow-md">
        A RANDOM GIFS
      </h1>

      <div className="flex flex-col items-center gap-10 w-full">
        <Random />
        <Tags />
      </div>
    </div>
  );
}

export default App;
