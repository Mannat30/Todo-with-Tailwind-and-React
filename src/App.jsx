import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState("");

  const [todo, setTodo] = useState(() => {
    try {
      const saved = localStorage.getItem("todo");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.log(error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));
  }, [todo]);

  function add() {
    if (task.trim() === "") {
      setError("Task cannot be empty");
      return;
    }

    setTodo([
      ...todo,
      {
        text: task,
        complete: false,
      },
    ]);

    setTask("");
    setError("");
  }

  function remove(index) {
    const updated = todo.filter((_, i) => i !== index);
    setTodo(updated);
  }

  function toggle(index) {
    const updated = [...todo];
    updated[index].complete = !updated[index].complete;
    setTodo(updated);
  }

  function saveEdit(index) {
    if (editText.trim() === "") return;

    const updated = [...todo];
    updated[index].text = editText;

    setTodo(updated);
    setEditIndex(null);
    setEditText("");
  }

  return (
    <div className="min-h-screen bg-blue-300">
      <h1 className="text-5xl font-bold text-center pt-4">
        To-Do App
      </h1>

      <div className="flex justify-center gap-8 text-xl font-semibold mt-4">
        <p>Total: {todo.length}</p>
        <p>Completed: {todo.filter(t => t.complete).length}</p>
        <p>Pending: {todo.filter(t => !t.complete).length}</p>
      </div>

      <div className="flex flex-col items-center mt-10 gap-4">
        <input
          className="text-2xl border p-2 rounded"
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter your task"
        />

        <button
          className="bg-red-500 text-white rounded px-4 py-2 hover:bg-red-400"
          onClick={add}
        >
          Add Task
        </button>

        {error && (
          <p className="text-red-700 font-semibold">
            {error}
          </p>
        )}

        <ul className="mt-8">
          {todo.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center w-[700px] text-2xl mb-4 bg-white p-3 rounded"
            >
              {editIndex === index ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border p-2 rounded"
                />
              ) : (
                <span
                  className={
                    item.complete
                      ? "line-through text-gray-500"
                      : ""
                  }
                >
                  {index + 1}. {item.text}
                </span>
              )}

              <div className="flex gap-3">
                <button
                  className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-400"
                  onClick={() => toggle(index)}
                >
                  {item.complete ? "Undo" : "Complete"}
                </button>

                {editIndex === index ? (
                  <button
                    className="bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-400"
                    onClick={() => saveEdit(index)}
                  >
                    Save
                  </button>
                ) : (
                  <button
                    className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-400"
                    onClick={() => {
                      setEditIndex(index);
                      setEditText(item.text);
                    }}
                  >
                    Edit
                  </button>
                )}

                <button
                  className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-400"
                  onClick={() => remove(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;