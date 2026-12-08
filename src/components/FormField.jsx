import styles from "./FormField.module.css";

export default function FormField({ label, name, type = "text", placeholder, required }) {
  return (
    <div className={styles.field}>
      <label htmlFor={name} className={styles.label}>
        {label}{required && " *"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className={styles.input}
      />
    </div>
  );
}