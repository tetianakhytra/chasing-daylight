import styles from "./Benefit.module.css";

export default function Benefit({ title, text }) {
  return (
    <div className={styles.benefit}>
      <p className={styles.title}>{title}</p>
      <p>{text}</p>
    </div>
  );
}