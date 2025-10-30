import axios from "axios";
import { useEffect, useState } from "react";
import Spinner from './Spinner';
import useGit from "../Hooks/useGit";

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;


function Random () {

  const {gif , loading , fetchData} = useGit();

  function clickHandler(event) {
    fetchData();
  }

  return(
    <div className="w-1/2 bg-green-400 rounded-lg border-black flex flex-col items-center gap-y-5 mt-[15px]">
      
      <h1 className="text-2xl font-bold text-white px-4 py-2 rounded-md shadow-md tracking-wide">
       Random Gifs
      </h1>

      {
        loading? (<Spinner />):(<img src={gif} width="450" />)
      }
      
        <button
  onClick={clickHandler}
  className="bg-white text-blue-800 font-semibold px-4 py-2 rounded-lg shadow hover:bg-blue-100 transition-all"
>
  Generate
</button>


    </div>
  )
}

export default Random;