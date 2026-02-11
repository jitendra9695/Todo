import { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  function handleAdd() {
    if (todo.trim() === "") return;

    setTodos([...todos, todo]);
    setTodo("");
  }
  function handleDelete(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">My Todo App</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="border p-2 flex-1 rounded"
            placeholder="Enter a Text"
          />

          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 rounded hover:bg-blue-400"
          >
            Add
          </button>
        </div>

        {todos.length === 0 && (
          <p className="text-gray-500 text-center">No todos available</p>
        )}

        <ul>
          {todos.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-50 p-2 mb-2 rounded"
            >
              <span>{item}</span>
              <button
                onClick={() => handleDelete(index)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
