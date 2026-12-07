import Button from "./Button";
import styles from "./CtaBanner.module.css";

export default function CtaBanner({ title, text, buttonLabel, buttonHref }) {
  return (
    <section className={styles.banner}>
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
      <Button href={buttonHref}>{buttonLabel}</Button>
    </section>
  );
}