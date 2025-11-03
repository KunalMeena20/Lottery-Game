import './App.css'
import { useState } from 'react'

function App() {
  let [rndNum, setRndNum] = useState(0);
  let [heading, setHeading] = useState("Lottery");

  function genRndNum() {
    let num = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    setRndNum(num);

    let digits = num.split('').map(Number);
    let sum = digits.reduce((a, b) => a + b);

    console.log(sum);

    if(sum == 15){
      setHeading("Lottery, 'Congratulations, you won!'");
    }else {
      setHeading("Lottery");  
    }
    
  }

  return (
    <>
    <h1>{heading}</h1>
    <p>Lottery Ticket = {rndNum}</p>
    <button onClick={genRndNum}>Get New Ticket</button>
    </>
  )
}

export default App
