import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { useTodos } from "./hooks/useTodos";
import Header from "./components/Header";
import AddTodo from "./components/AddTodo";
import FilterBar from "./components/FilterBar";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";
import styles from "./App.module.css";

function TodoApp() {
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo, clearCompleted } =
    useTodos();
  const [filter, setFilter] = useState("All");

  const completed = todos.filter((t) => t.completed).length;
  const active = todos.length - completed;
  const filtered = todos.filter((t) =>
    filter === "All" ? true : filter === "Active" ? !t.completed : t.completed,
  );

  return (
    <div className={styles.page}>
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.card}>
        <Header remaining={active} total={todos.length} />
        <AddTodo onAdd={addTodo} />
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          hasCompleted={completed > 0}
          onClearCompleted={clearCompleted}
          total={todos.length}
          active={active}
          completed={completed}
        />
        <TodoList
          todos={filtered}
          filter={filter}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
        <Footer total={todos.length} completed={completed} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TodoApp />
    </ThemeProvider>
  );
}
