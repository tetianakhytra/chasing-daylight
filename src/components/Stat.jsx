import styles from "./Stat.module.css";

export default function Stat({ number, text }) {
  return (
    <div className={styles.stat}>
      <p className={styles.number}>{number}</p>
      <p>{text}</p>
    </div>
  );
}