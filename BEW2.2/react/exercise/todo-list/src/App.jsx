// import { useState } from "react";
// import AddTodoForm from "./AddTodoForm";
// import TodoList from "./TodoList";

// function App() {
//   const [todos, setTodos] = useState([
//     { id: 1, label: "Task 1", isCompleted: true },
//     { id: 2, label: "Task 2", isCompleted: false },
//     { id: 3, label: "Task 3", isCompleted: false },
//   ]);
//   // if want to update useState variable, need to use setTodos

//   // STEP 7
//   const addNewTodo = (newTodo) => {
//     setTodos([...todos, newTodo]);
//   };

//   // let newId
//   // if(todos.length == 0){
//   //    newId = 101
//   // } else {
//   //      newId = todos[todos.length - 1].id + 1
//   // }

//   // (in ternary operator)
//   // const newId = todos.length === 0 ? 101 : todos[todos.length - 1].id + 1

//   const toggleTodo = (id) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
//       ),
//     );
//   };

//   const deleteTodo = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id));
//   };

//   return (
//     <div
//       className="card rounded shadow-sm"
//       style={{
//         maxWidth: "500px",
//         margin: "60px auto",
//       }}
//     >
//       <div className="card-body">
//         <h3 className="card-title mb-3">My Todo List</h3>
//         <TodoList
//           todoList={todos}
//           onToggle={toggleTodo}
//           onDelete={deleteTodo}
//         />
//         {/* STEP 5                 STEP 6 */}
//         <AddTodoForm addNewTodo={addNewTodo} />
//       </div>
//     </div>
//   );
// }

// export default App;






// Paul ans
import { useEffect, useState } from 'react';
import AddTodoForm from './AddTodoForm';
import TodoList from './TodoList';


function App() {
  // const [state , setState] = useState(initialState)
  const [todos , setTodos] = useState([
    // {
    //   id: 1,
    //   label: "Task 1",
    //   isCompleted: true
    // },
    // {
    //   id: 2,
    //   label: "Task 2",
    //   isCompleted: false
    // },
    // {
    //   id: 3,
    //   label: "Task 3",
    //   isCompleted: false
    // },
  ]);
  const [initialLoad, setInitialLoad] = useState(true)

const toggleIsCompleted = (clickedId) => {
    setTodos(todos.map((todo) => {
        return todo.id === clickedId ? {...todo, isCompleted: !todo.isCompleted} : todo
    }))
}

const toggleIsDeleted = (clickedId) => {
  setTodos(todos.filter((todo) => {
    return todo.id !== clickedId
  }))
}

  // Create one more useState variable named 'newTodo',the default value is an empty string
  // const [newTodo , setNewTodo] = useState(" ")

  // const addTodo = () => {
  //   const sampleNewTodo = {
  //     label: "Task 4",
  //     isCompleted: false,
  //   };
  //   setTodos([...todos, sampleNewTodo]);
  // };
// Step 7
  const addNewTodo = (newTodo) => {
    let newId
    if(todos.length == 0){
      newId = 101
    }else{
      newId = todos[todos.length - 1].id + 1
    }
    // console.log(todos)
    const newTodoWithId = {id: newId, ...newTodo}
    console.log(newTodoWithId)
    setTodos([...todos, newTodoWithId])
  }

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos")
    const todosArray = JSON.parse(savedTodos)
    setTodos(todosArray)
  }, [])

  useEffect(() => {
    if(initialLoad){
      setInitialLoad(false)
      return
    }
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

 return (
  <div className='card rounded shadow-sm' style={{maxWidth: "500px", margin: "60px auto",}}>
    <div className="card-body">
      <h3 className="card-title mb-3">My Todo List</h3>
      < TodoList todoList={todos} toggleIsCompleted={toggleIsCompleted} toggleIsDeleted={toggleIsDeleted} />
      {/*          Step 5        Step 6*/}
      < AddTodoForm addNewTodo={addNewTodo} />
      {/* <button onClick={addTodo}>Add todo</button> */}
    </div>
  </div>
 );
}

export default App