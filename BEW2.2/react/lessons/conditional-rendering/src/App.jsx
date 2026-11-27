import { useState } from "react";
import Task from "./Task";
import NoTasksFound from "./NoTasksFound";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      task: "Sweep the floor",
      isDone: false,
    },
    {
      id: 2,
      task: "Kill the cockroach",
      isDone: true,
    },
    {
      id: 3,
      task: "Buy groceries",
      isDone: false,
    },
    {
      id: 4,
      task: "Fix the roof",
      isDone: false,
    },
  ]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  const [isFormVisible, setIsFormVisible] = useState(true);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  let displayedTask;
  switch (filter) {
    case "done":
      displayedTask = tasks.filter((task) => task.isDone);
      break;
    case "undone":
      displayedTask = tasks.filter((task) => !task.isDone);
      break;
    default:
      displayedTask = tasks;
  }

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // get the latest id
    const getLastId = tasks[tasks.length - 1].id;
    const newTaskObject = {
      id: getLastId + 1,
      task: newTask,
      isDone: false,
    }; // Form the new task object to put inside array
    setTasks([...tasks, newTaskObject]); // Put the new object into the array
    setNewTask(""); // Clear the input so user can type a new one
  };

  const toggleTaskStatus = (id) => {
    setTasks(
      tasks.map((task) => {
        return task.id === id ? { ...task, isDone: !task.isDone } : task;
      }),
    );
  };

  return (
    <div>
      <h1 className="text-center my-3">Task Manager</h1>
      <div className="d-flex justify-content-center mb-3">
        <div className="btn-group" role="group">
          <button
            onClick={() => handleFilterChange("all")}
            className="btn btn-primary"
          >
            All
          </button>
          <button
            onClick={() => handleFilterChange("done")}
            className="btn btn-success"
          >
            Done
          </button>
          <button
            onClick={() => handleFilterChange("undone")}
            className="btn btn-danger"
          >
            Undone
          </button>
        </div>
      </div>

      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="btn btn-secondary mb-3"
      >
        {isFormVisible ? "Hide Form" : "Show Form"}
      </button>

      {isFormVisible && (
        <form onSubmit={handleSubmit} className="mb-3">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Add a task..."
              value={newTask} // variable
              onChange={handleInputChange} // function
            />
            <button className="btn btn-primary">Add Task</button>
          </div>
        </form>
      )}

      {displayedTask.length > 0 ? (
        displayedTask.map((task, key) => (
          <Task key={task.id} {...task} toggleTaskButton={toggleTaskStatus} />
        ))
      ) : (
        <NoTasksFound />
      )}
    </div>
  );
}

export default App;

// import { useState } from 'react';
// import Task from './Task';
// import NoTasksFound from './NoTasksFound';

// function App() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([
//     { id: 1, text: 'First Task', isDone: false },
//     { id: 2, text: 'Second Task', isDone: false },
//   ]);
//   const [filter, setFilter] = useState("all");
//   const [isFormVisible, setIsFormVisible] = useState(true);

//   const handleInputChange = (e) => {
//     setTask(e.target.value);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const newTask = { id: Date.now(), text: task, isDone: false };
//     setTasks([...tasks, newTask]);
//     setTask("");
//   };

//   const toggleTaskStatus = (id) => {
//     setTasks(tasks.map((t) =>
//       t.id === id ? { ...t, isDone: !t.isDone } : t
//     ));
//   };

//   const handleFilterChange = (newFilter) => {
//     setFilter(newFilter);
//   };

//   let displayedTasks;
//   switch (filter) {
//     case 'done':
//       displayedTasks = tasks.filter(t => t.isDone);
//       break;
//     case 'undone':
//       displayedTasks = tasks.filter(t => !t.isDone);
//       break;
//     default:
//       displayedTasks = tasks;
//   }

//   return (
//     <div className="container">
//       <h1 className="text-center my-3">Task Manager</h1>

//       <div className="d-flex justify-content-center mb-3">
//         <div className="btn-group" role="group">
//           <button onClick={() => handleFilterChange("all")} className="btn btn-primary">All</button>
//           <button onClick={() => handleFilterChange("done")} className="btn btn-success">Done</button>
//           <button onClick={() => handleFilterChange("undone")} className="btn btn-danger">Undone</button>
//         </div>
//       </div>

//       <button onClick={() => setIsFormVisible(!isFormVisible)} className="btn btn-secondary mb-3">
//         {isFormVisible ? "Hide Form" : "Show Form"}
//       </button>

//       {isFormVisible && (
//         <form onSubmit={handleSubmit} className="mb-3">
//           {/*           a function               */}
//           <input
//             type="text"
//             value={task}
//             // put a variable inside a value in form
//             onChange={handleInputChange}
//             className="form-control"
//             placeholder="Enter a new task"
//             required
//           />
//           <button type="submit" className="btn btn-primary mt-3">Add Task</button>
//         </form>
//       )}

//       {displayedTasks.length > 0 ? (
//         displayedTasks.map(t => (
//           <Task
//             key={t.id}
//             task={t.text}
//             isDone={t.isDone}
//             onToggle={() => toggleTaskStatus(t.id)}
//           />
//         ))
//       ) : (
//         <NoTasksFound />
//       )}
//     </div>
//   );
// }

// export default App;
