// import { useState } from "react";
//                                       // STEP 4: jump back to App.jsx
// export default function AddTodoForm({ addNewTodo }) {
//   const [newTodo, setNewTodo] = useState("");

//   // STEP 2
//   const handleSubmit = (e) => {
//     e.preventDefault(); // prevent the page refresh

//     if (!newTodo) return; // don't add empty task

//     const newTodoObject = {
//       id: Date.now(),
//       label: newTodo,
//       isCompleted: false,
//     };

//     // STEP 3
//     addNewTodo(newTodoObject);
//     setNewTodo(""); // clear the input field
//   };

//   return (
//     <div className="mt-4">
//       <form
//         className="d-flex justify-content-between align-items-center"
//         onSubmit={handleSubmit}
//       >
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Add new item..."
//           value={newTodo}
//           onChange={(e) => setNewTodo(e.target.value)}
//           required
//         />
//         <button type="submit" className="btn btn-primary btn-sm rounded ms-2"> {/* STEP 1 */}
//           Add
//         </button>
//       </form>
//     </div>
//   );
// }



// Paul ans
import { useState } from "react";
// Step 4
export default function AddTodoForm({addNewTodo}){
    const [newTodo , setNewTodo] = useState(" ")
    // Step 2
    const handleAddButtonClick = (e) => {
        e.preventDefault() // refresh the page
        const newTodoObject = {
            label: newTodo,
            isCompleted: false
        }
        // Step 3
        addNewTodo(newTodoObject)
        setNewTodo("")
    }
    return (
        <div className="mt-4">
        <form className="d-flex justify-content-between align-items-center">
            <input
                type="text"
                className="form-control"
                placeholder="Add new item..."
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                required
            />
            <button 
                className="btn btn-primary btn-sm rounded ms-2"
                onClick={handleAddButtonClick} // Step 1
                >
                Add
                </button>
        </form>
        </div>
        
    );
}