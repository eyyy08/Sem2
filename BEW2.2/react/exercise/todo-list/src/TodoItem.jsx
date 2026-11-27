// function TodoItem({ id, label, isCompleted, onToggle, onDelete }) {
//   return (
//     <li className="list-group-item d-flex justify-content-between align-items-center">
//       <div>
//         <button
//           className={`btn btn-sm ${isCompleted ? "btn-success" : "btn-light"}`}
//           onClick={() => onToggle(id)}
//         >
//           <i className={`bi ${isCompleted ? "bi-check-square" : "bi-square"}`}></i>
//         </button>
//         <span
//           className={`ms-2 ${isCompleted ? "text-decoration-line-through" : ""}`}
//         >
//           {label}
//         </span>
//       </div>
//       <div>
//         <button className="btn btn-sm btn-danger" onClick={() => onDelete(id)}>
//           <i className="bi bi-trash"></i>
//         </button>
//       </div>
//     </li>
//   );
// }

// export default TodoItem;








// Paul ans
export default function TodoItem({
  id,
  label,
  isCompleted,
  toggleIsCompletedFromTodoItem,
  toggleDeletedFromTodoItem,
}) {
  const handleCheckboxClick = (e) => {
    toggleIsCompletedFromTodoItem(id);
  };

  const deleteButton = (e) => {
    toggleDeletedFromTodoItem(id);
  };
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <button
          onClick={handleCheckboxClick}
          className={`btn btn-sm btn-${isCompleted ? "success" : "light"}`}
        >
          <i className={`bi bi${isCompleted ? "-check" : ""}-square`}></i>
        </button>
        <span
          className={`ms-2 ${isCompleted ? "text-decoration-line-through" : ""}`}
        >
          {label}
        </span>
      </div>
      <div>
        <button onClick={deleteButton} className="btn btn-sm btn-danger">
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </li>
  );
}
