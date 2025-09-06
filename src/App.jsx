import { useState } from "react";
import Counter from "./Counter";
import "./App.css";
import Batsman from "./Batsman";

function App() {
  function handleClick() {
    alert("I'm clicked");
  }
  const handleClick3 = () => {
    alert("I'm clicked 3");
  };

  const handleAdd5 = (num) => {
    const newNumber = num + 5;
    alert(newNumber);
  };
  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      {/* {<button onclick="handleClick()">Click Me</button>} */}
      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("I'm clicked");
        }}
      >
        Click Me 2
      </button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert("I'm clicked 4!")}>Click Me 4</button>
      <button onClick={() => handleAdd5(7)}>Click to Add 5</button>
    </>
  );
}

export default App;
