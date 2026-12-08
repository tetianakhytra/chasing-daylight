import styles from "./page.module.css";
import FormField from "@/components/FormField";

export default function BookADemo() {
  return (
    <section className={styles.page}>
      <h1>Book a demo</h1>
      <p className={styles.intro}>
        Leave your details and we will contact you to agree a time for a short demo
      </p>

      <form className={styles.form}>
        <FormField label="Name" name="name" placeholder="Your name" required />
        <FormField label="Work email" name="email" type="email" placeholder="name@company.com" required />
        <FormField label="Company" name="company" placeholder="Company name" required />

        <label htmlFor="message" className={styles.label}>Message (optional)</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="How can we help you?"
          className={styles.textarea}
        ></textarea>

        <button type="submit" className={styles.submit}>Send request</button>
      </form>

      <p className={styles.note}>
        * required<br />
        We use your details only to contact you about the demo
      </p>
    </section>
  );
}