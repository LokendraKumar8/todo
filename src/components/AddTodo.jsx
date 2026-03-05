import { useState } from "react";
import styles from "./AddTodo.module.css";

const PRIORITIES = [
  { value: "high", label: "🔴 High" },
  { value: "medium", label: "🟡 Medium" },
  { value: "low", label: "🟢 Low" },
];

export default function AddTodo({ onAdd }) {
  const [value, setValue] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleAdd = () => {
    if (!value.trim()) return;
    onAdd(value, priority);
    setValue("");
    setPriority("medium");
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputRow}>
        <input
          className={styles.input}
          type="text"
          value={value}
          placeholder="Add a new task..."
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button className={styles.addBtn} onClick={handleAdd}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>
      <div className={styles.priorities}>
        {PRIORITIES.map((p) => (
          <button
            key={p.value}
            className={`${styles.priorityBtn} ${priority === p.value ? styles.active : ""}`}
            onClick={() => setPriority(p.value)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
