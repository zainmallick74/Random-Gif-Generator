import React from "react";
import axios from "axios";
import { useState } from "react";
import Tags from "../component/Tags";
import { useEffect } from "react";

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const useGit = (Tags) => {
   const [gif,setGifs] = useState(""); 
  const [loading , setLoading]= useState(false);
  const tagUrl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${Tags}`;
const randomUrl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${Tags}`;


  async function fetchData(Tags) {
    setLoading(true);
     const {data} = await axios.get(Tags?tagUrl:randomUrl);
     const imageSource = data.data.images.downsized_large.url;
     console.log(imageSource);
     setGifs(imageSource);
     setLoading(false);
     }

  useEffect(() => {
  fetchData();
  },[])

  return{gif , loading , fetchData}
}

export default useGit;
