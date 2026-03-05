import styles from "./FilterBar.module.css";

const FILTERS = ["All", "Active", "Completed"];

export default function FilterBar({
  filter,
  setFilter,
  hasCompleted,
  onClearCompleted,
  total,
  active,
  completed,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`${styles.btn} ${filter === f ? styles.active : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
            <span className={styles.count}>
              {f === "All" ? total : f === "Active" ? active : completed}
            </span>
          </button>
        ))}
      </div>
      {hasCompleted && (
        <button className={styles.clearBtn} onClick={onClearCompleted}>
          Clear done
        </button>
      )}
    </div>
  );
}
