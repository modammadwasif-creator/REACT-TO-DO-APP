import { useEffect, useState } from "react";
import "./App.css";

const STORAGE_KEY = "todos";
const FILTERS = ["All", "Active", "Completed"];

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTodos([{ id: Date.now(), title, done: false }, ...todos]);
    setText("");
  };

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.title);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    const title = editText.trim();
    if (!title) return;
    setTodos(todos.map((t) => (t.id === editId ? { ...t, title } : t)));
    setEditId(null);
  };

  const visible = todos.filter((t) => {
    if (filter === "Active") return !t.done;
    if (filter === "Completed") return t.done;
    return true;
  });

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="app">
      <h1>Todo App</h1>

      <form className="row" onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ul>
        {visible.map((todo) => (
          <li key={todo.id}>
            {editId === todo.id ? (
              <form className="row grow" onSubmit={saveEdit}>
                <input
                  autoFocus
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => e.key === "Escape" && setEditId(null)}
                  aria-label="Edit task"
                />
                <button type="submit">Save</button>
              </form>
            ) : (
              <>
                <label className="grow">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className={todo.done ? "done" : ""}>{todo.title}</span>
                </label>
                <button onClick={() => startEdit(todo)}>Edit</button>
                <button className="danger" onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {visible.length === 0 && <p className="muted">No tasks found.</p>}

      <footer>
        <span className="muted">
          {remaining} {remaining === 1 ? "task" : "tasks"} left
        </span>
        <button onClick={() => setTodos(todos.filter((t) => !t.done))}>
          Clear completed
        </button>
      </footer>
    </main>
  );
}
