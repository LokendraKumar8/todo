import styles from "./Footer.module.css";

export default function Footer({ total, completed }) {
  return (
    <footer className={styles.footer}>
      <span className={styles.stat}>{total} total</span>
      <span className={styles.dot}>·</span>
      <span className={styles.stat}>{completed} done</span>
      <span className={styles.dot}>·</span>
      <span className={styles.stat}>{total - completed} left</span>
    </footer>
  );
}
