import { useState } from 'react'
import './App.css'

//class componenets,functional components
//React lifecycle:Mounting phase(a componenet is created and inserted into the Document Object model)
//Updating phase(when a component is re-renders, state/props change)
//unmouting phase(removed the compoenent from dom)-removes timers,cancle api calls


import { useEffect } from 'react'
export default function Example(){
  const[count, setCount] = useState(0);

  //mount:
  useEffect(()=>{
    console.log("mounted");
  }, []);

  //update:
  useEffect(() =>{
    console.log("updated count:", count);
  }, [count]);

  //unmount:
  useEffect(() =>{
    const timer = setInterval(() => console.log("running"), 1000)
    return() => clearInterval(timer);//cleanup
  }, []);
  return <button onClick={() => setCount(count + 1)}>Count</button>
}
//ways to center a div