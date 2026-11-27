import { useState } from "react";

export default function Calculator() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState(0);

  const addButtonClick = (e) => {
    e.preventDefault();
    setCount(count + Number(inputValue));
  };

  const subtractButtonClick = (e) => {
    e.preventDefault();
    setCount(count - Number(inputValue));
  };

  const multiplyButtonClick = (e) => {
    e.preventDefault();
    setCount(count * Number(inputValue));
  };

  const divideButtonClick = (e) => {
    e.preventDefault();
    if (Number(inputValue) === 0) {
      alert("Cannot divide by zero");
      return;
    }
    setCount(count / Number(inputValue));
  };

   const resetButtonClick = (e) => {
    e.preventDefault();
    setCount(0);
  };

  return (
    <div>
      <h2>Calculator</h2>
      <p>Current value is {count}</p>
      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        //                            always return it as a string
      />
      <br />
      <button onClick={addButtonClick}>Add (+)</button>
      <br />
      <button onClick={subtractButtonClick}>Subtract (-)</button>
      <br />
      <button onClick={multiplyButtonClick}>Multiply (×)</button>
      <br />
      <button onClick={divideButtonClick}>Divide (÷)</button>
      <br />
      <button onClick={resetButtonClick}>Reset count</button>
    </div>
  );
}










// shorter way
// const calculate = (operation) => {
//   const value = Number(inputValue);
//   if (operation === "add") setCount(count + value);
//   if (operation === "subtract") setCount(count - value);
//   if (operation === "multiply") setCount(count * value);
//   if (operation === "divide") {
//     if (value === 0) return alert("Cannot divide by zero");
//     setCount(count / value);
//   }
// };

// // buttons
// <button onClick={() => calculate("add")}>Add (+)</button>
// <button onClick={() => calculate("subtract")}>Subtract (-)</button>
// <button onClick={() => calculate("multiply")}>Multiply (×)</button>
// <button onClick={() => calculate("divide")}>Divide (÷)</button>