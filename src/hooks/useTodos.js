import { useState } from "react";

const INITIAL_TODOS = [
  { id: 1, text: "Design a stunning UI", completed: true, priority: "high" },
  { id: 2, text: "Build CRUD operations", completed: false, priority: "high" },
  {
    id: 3,
    text: "Add dark & light theme",
    completed: false,
    priority: "medium",
  },
  { id: 4, text: "Write clean components", completed: false, priority: "low" },
];

export function useTodos() {
  const [todos, setTodos] = useState(INITIAL_TODOS);

  const addTodo = (text, priority = "medium") => {
    if (!text.trim()) return;
    setTodos((prev) => [
      { id: Date.now(), text: text.trim(), completed: false, priority },
      ...prev,
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const updateTodo = (id, newText) => {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t)),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  return { todos, addTodo, toggleTodo, updateTodo, deleteTodo, clearCompleted };
}
