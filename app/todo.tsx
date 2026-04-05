"use client";

import { useEffect, useState } from "react";

type TodoStatus = "todo" | "done" | "deleted";

type Todo = {
  id: number;
  text: string;
  status: TodoStatus;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  // Load
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch {}
    }
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      status: "todo",
    };

    setTodos((prev) => [...prev, newTodo]);
    setInput("");
  };

  const markDone = (id: number) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "done" } : t
      )
    );
  };

  const markTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "todo" } : t
      )
    );
  };

  const removeTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "deleted" } : t
      )
    );
  };

  const visibleTodos = todos.filter((t) => t.status !== "deleted");

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>✨ Todo App</h1>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
          />
          <button style={styles.addBtn} onClick={addTodo}>
            Add
          </button>
        </div>

        <ul style={styles.list}>
          {visibleTodos.map((todo) => (
            <li key={todo.id} style={styles.item}>
              <span
                style={{
                  ...styles.text,
                  textDecoration:
                    todo.status === "done" ? "line-through" : "none",
                  opacity: todo.status === "done" ? 0.6 : 1,
                }}
              >
                {todo.text}
              </span>

              <div style={styles.actions}>
                {todo.status === "todo" ? (
                  <button
                    style={styles.doneBtn}
                    onClick={() => markDone(todo.id)}
                  >
                    ✅
                  </button>
                ) : (
                  <button
                    style={styles.undoBtn}
                    onClick={() => markTodo(todo.id)}
                  >
                    ↩️
                  </button>
                )}

                <button
                  style={styles.deleteBtn}
                  onClick={() => removeTodo(todo.id)}
                >
                  🗑
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    color: "#fff",
  },
  card: {
    background: "#1e293b",
    padding: 24,
    borderRadius: 12,
    width: 400,
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },
  title: {
    marginBottom: 16,
    textAlign: "center",
  },
  inputRow: {
    display: "flex",
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    border: "none",
  },
  addBtn: {
    padding: "8px 12px",
    background: "#22c55e",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderBottom: "1px solid #334155",
  },
  text: {
    flex: 1,
  },
  actions: {
    display: "flex",
    gap: 6,
  },
  doneBtn: {
    background: "#22c55e",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  undoBtn: {
    background: "#eab308",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#ef4444",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};