import styles from "./EasymoveLink.module.css";

export default function EasymoveLink({ title, text, linkText, tone = "white" }) {
  return (
    <section className={`${styles.discover} ${styles[tone]}`}>
      <h2>{title}</h2>
      <p className={styles.text}>{text}</p>
      <a
        className={styles.link}
        href="https://easymoveapp.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        {linkText} <span aria-hidden="true">↗&#xFE0E;</span>
      </a>
    </section>
  );
}