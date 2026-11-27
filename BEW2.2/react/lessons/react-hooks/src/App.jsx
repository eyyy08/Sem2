import { useState, useEffect } from "react"

const App = () => {
  const [count, setCount] = useState(0)
  const [secondCount, setSecondCount] = useState(0)

  // useEffect Dependency Array behaviours
  // No Dependency Array - Effect will run on every re-render, that means no matter what useState variable is being updated, it will run.
  // Empty Dependency Array - Effect will run ONLY on the first load of the component.
  // Dependency Array with useState variable - Effect will run when useState variable value changes, or respective setter function of the useState variable is called.

  useEffect(() => {
    // setCount(count + 1) // it will keep rendering itself again and again, DO NOT DO THIS
    document.title = `first ${count} times, second ${secondCount} times`}, [count, secondCount])
    // do not change the variable in a useEffect
  // useEffect only happen one time if put []
  // it only detect changes from dependency array, if put variabla in the []
  // can put more than one dependency array, detect changes from 2 variables

  return (
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button className="btn btn-primary ml-3" onClick={() => setCount(count + 1)}>
        Click me
      </button>
      
      <p>You clicked {secondCount} times</p>
      <button className="btn btn-primary ml-3" onClick={() => setSecondCount(secondCount + 1)}>
        Click me
      </button>
    </div>
  )
}

export default App