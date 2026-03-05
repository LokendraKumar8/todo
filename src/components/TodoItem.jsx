import { useState } from "react";
import styles from "./TodoItem.module.css";

const PRIORITY_COLORS = { high: "#f87171", medium: "#fbbf24", low: "#34d399" };

function EditIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4h6v2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const saveEdit = () => {
    onUpdate(todo.id, editText);
    setEditing(false);
  };
  const cancelEdit = () => {
    setEditText(todo.text);
    setEditing(false);
  };

  const color = PRIORITY_COLORS[todo.priority] || PRIORITY_COLORS.medium;

  return (
    <div className={`${styles.item} slide-down`}>
      <div className={styles.priorityBar} style={{ background: color }} />

      <button
        className={`${styles.checkbox} ${todo.completed ? styles.checked : ""}`}
        onClick={() => onToggle(todo.id)}
        style={todo.completed ? { background: color, borderColor: color } : {}}
      >
        {todo.completed && <CheckIcon />}
      </button>

      <div className={styles.content}>
        {editing ? (
          <input
            autoFocus
            className={styles.editInput}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") cancelEdit();
            }}
            onBlur={saveEdit}
          />
        ) : (
          <span
            className={`${styles.text} ${todo.completed ? styles.done : ""}`}
          >
            {todo.text}
          </span>
        )}
        <span className={styles.tag} style={{ color }}>
          {todo.priority}
        </span>
      </div>

      <div className={styles.actions}>
        {!editing && (
          <button
            className={styles.editBtn}
            onClick={() => setEditing(true)}
            title="Edit"
          >
            <EditIcon />
          </button>
        )}
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(todo.id)}
          title="Delete"
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}
