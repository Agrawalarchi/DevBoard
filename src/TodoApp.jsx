import { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "todo_tasks";

function TodoInput({ onAdd }) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  };

  return (
    <div className="todo-input-row">
      <input
        placeholder="What do you need to do?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <button className="btn btn-primary" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

function TodoFilter({ active, onChange, counts }) {
  const filters = [
    { key: "all", label: `All (${counts.all})` },
    { key: "pending", label: `Pending (${counts.pending})` },
    { key: "completed", label: `Completed (${counts.completed})` },
  ];
  return (
    <div className="filter-row">
      {filters.map((f) => (
        <button
          key={f.key}
          className={`filter-btn ${active === f.key ? "active" : ""}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(todo.task);

  const saveEdit = () => {
    const trimmed = editVal.trim();
    if (trimmed) onEdit(todo.id, trimmed);
    setEditing(false);
  };

  return (
    <li className="todo-item-row">
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.isDone}
        onChange={() => onToggle(todo.id)}
      />
      {editing ? (
        <>
          <input
            className="todo-edit-input"
            value={editVal}
            onChange={(e) => setEditVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") setEditing(false);
            }}
            autoFocus
          />
          <button className="btn btn-sm btn-primary" onClick={saveEdit}>
            Save
          </button>
          <button
            className="btn btn-sm btn-ghost"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <span className={`todo-text ${todo.isDone ? "done" : ""}`}>
            {todo.task}
          </span>
          <div className="todo-actions">
            <button
              className="icon-btn"
              title="Edit"
              onClick={() => {
                setEditVal(todo.task);
                setEditing(true);
              }}
            >
              Edit
            </button>
            <button
              className="icon-btn delete"
              title="Delete"
              onClick={() => onDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback(
    (text) => {
      const isDuplicate = tasks.some(
        (t) => t.task.toLowerCase() === text.toLowerCase()
      );
      if (isDuplicate) {
        alert("Task already exists!");
        return;
      }
      setTasks((prev) => [...prev, { id: uuidv4(), task: text, isDone: false }]);
    },
    [tasks]
  );

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isDone: !t.isDone } : t))
    );
  }, []);

  const editTask = useCallback((id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, task: newText } : t))
    );
  }, []);

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.isDone).length,
    completed: tasks.filter((t) => t.isDone).length,
  };

  const filtered = tasks.filter((t) => {
    if (filter === "pending") return !t.isDone;
    if (filter === "completed") return t.isDone;
    return true;
  });

  return (
    <div className="page-section">
      <p className="page-title">My Todo List</p>
      <p className="page-subtitle">
        Keep track of your day — add, edit, and complete tasks.
      </p>

      <div className="card">
        <TodoInput onAdd={addTask} />
        <TodoFilter active={filter} onChange={setFilter} counts={counts} />

        {filtered.length === 0 ? (
          <div className="empty-state">
            {tasks.length === 0
              ? "No tasks yet. Add one above!"
              : "No tasks match this filter."}
          </div>
        ) : (
          <ul className="todo-list">
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={deleteTask}
                onToggle={toggleTask}
                onEdit={editTask}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
