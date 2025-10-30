 
// import React, { useState } from "react";
// import "./todolist.css";
// import { BiCheckCircle, BiEdit, BiTrash, BiRefresh } from "react-icons/bi";

// function ToDoList() {
//   const [todos, setTodos] = useState([]);
//   const [inputValue, setInputValue] = useState("");
//   const [editIndex, setEditIndex] = useState(-1);

//   const addTodo = () => {
//     if (inputValue.trim() !== "") {
//       if (editIndex !== -1) {
//         const updatedTodos = [...todos];
//         updatedTodos[editIndex] = {
//           task: inputValue,
//           completed: updatedTodos[editIndex].completed,
//         };
//         setTodos(updatedTodos);
//         setInputValue("");
//         setEditIndex(-1);
//       } else {
//         setTodos([...todos, { task: inputValue, completed: false }]);
//         setInputValue("");
//       }
//     }
//   };

//   const startEdit = (index) => {
//     setInputValue(todos[index].task);
//     setEditIndex(index);
//   };

//   const cancelEdit = () => {
//     setInputValue("");
//     setEditIndex(-1);
//   };
//   const removeTodo = (index) => {
//     const updatedTodos = todos.filter((_, i) => i !== index);
//     setTodos(updatedTodos);
//   };
//   const toggleComplete = (index) => {
//     const updatedTodos = [...todos];
//     updatedTodos[index].completed = !updatedTodos[index].completed;
//     setTodos(updatedTodos);
//   };

//   return (
//     <div className="todo-container">
//       <h2>My To-Do List</h2>

//       <div className="input-section">
//         <input
//           type="text"
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//           placeholder="Enter a new Task"
//           className="input-field"
//         />

//         {editIndex !== -1 ? (
//           <div>
//             <button onClick={addTodo}
//               className="update-btn"
//             >
//               <BiCheckCircle />
//             </button>
//             <button onClick={cancelEdit}
//               className="cancel-btn"
//             >
//               <BiRefresh />
//             </button>
//           </div>
//         ) : (
//           <button onClick={addTodo}
//             className="add-btn"
//           >
//             Add
//           </button>
//         )}
//       </div>

//       <ul className="todo-list">
//         {todos.map((todo, index) => (
//           <li
//             key={index}
//             className={`todo ${todo.completed ? "completed" : ""}`}
//           >
//             {todo.task}
//             <div className="button-group">
//               <button 
//                 className="btn edit-btn"
//                 onClick={() => startEdit(index)}
//               >
//                 <BiEdit />
//               </button>
//               <button
//                 className="btn delete-btn"
//                 onClick={() => setTodos(todos.filter((_, i) => i !== index))}
//               >
//                 <BiTrash />
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default ToDoList;

import React, { useState } from "react";
import "./todolist.css";
import { BiCheckCircle, BiEdit, BiTrash, BiRefresh } from "react-icons/bi";

function ToDoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editIndex, setEditIndex] = useState(-1);

  // ✅ Add or update a todo
  const addTodo = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue === "") return;

    if (editIndex !== -1) {
      // Edit existing todo
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = {
        ...updatedTodos[editIndex],
        task: trimmedValue,
      };
      setTodos(updatedTodos);
      setEditIndex(-1);
    } else {
      // Add new todo
      setTodos([...todos, { task: trimmedValue, completed: false }]);
    }

    setInputValue("");
  };

  // ✅ Start editing a todo
  const startEdit = (index) => {
    setInputValue(todos[index].task);
    setEditIndex(index);
  };

  // ✅ Cancel edit mode
  const cancelEdit = () => {
    setInputValue("");
    setEditIndex(-1);
  };

  // ✅ Remove a todo
  const removeTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  // ✅ Toggle completed status
  const toggleComplete = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  return (
    <div className="todo-container">
      <h2>My To-Do List</h2>

      {/* Input Section */}
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new task"
          className="input-field"
        />

        {editIndex !== -1 ? (
          <>
            <button
              onClick={addTodo}
              className="update-btn"
              title="Update Task"
            >
              <BiCheckCircle />
            </button>
            <button
              onClick={cancelEdit}
              className="cancel-btn"
              title="Cancel Edit"
            >
              <BiRefresh />
            </button>
          </>
        ) : (
          <button
            onClick={addTodo}
            className="add-btn"
            title="Add Task"
          >
            Add
          </button>
        )}
      </div>

      {/* Todo List */}
      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li
            key={index}
            className={`todo ${todo.completed ? "completed" : ""}`}
          >
            <span
              className="task-text"
              onClick={() => toggleComplete(index)}
            >
              {todo.task}
            </span>

            <div className="button-group">
              <button
                className="btn edit-btn"
                onClick={() => startEdit(index)}
                title="Edit Task"
              >
                <BiEdit />
              </button>
              <button
                className="btn delete-btn"
                onClick={() => removeTodo(index)}
                title="Delete Task"
              >
                <BiTrash />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;