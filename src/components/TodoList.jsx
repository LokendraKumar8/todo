import TodoItem from "./TodoItem";
import styles from "./TodoList.module.css";

const EMPTY = {
  All: { icon: "✦", msg: "No tasks yet. Add one above!" },
  Active: { icon: "🎯", msg: "No active tasks — you're all caught up!" },
  Completed: { icon: "⭐", msg: "Nothing completed yet. Keep going!" },
};

export default function TodoList({
  todos,
  onToggle,
  onUpdate,
  onDelete,
  filter,
}) {
  if (todos.length === 0) {
    const e = EMPTY[filter];
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>{e.icon}</span>
        <p className={styles.emptyMsg}>{e.msg}</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
