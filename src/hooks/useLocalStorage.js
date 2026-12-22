import { useEffect, useState } from "react";

const STORAGE_KEY = 'blog-theme'

const useLocalStorage = ()=>{

  const [theme,setTheme] = useState(()=>{
    const currentTheme = localStorage.getItem(STORAGE_KEY);
    return currentTheme ==='dark'?'dark':'light'
  });


  useEffect(()=>{
    localStorage.setItem(STORAGE_KEY,theme)
  },[theme])

  const toggleTheme = ()=>{
    setTheme((prevTheme)=>prevTheme==='dark'?'light':'dark')
  }

  return {theme,toggleTheme}

}

export default useLocalStorage;