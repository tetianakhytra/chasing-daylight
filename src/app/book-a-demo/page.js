"use client";

import { useState } from "react";
import styles from "./page.module.css";
import FormField from "@/components/FormField";
import Button from "@/components/Button";
import Image from "next/image";

export default function BookADemo() {
  const [status, setStatus] = useState("idle");
  const [errorText, setErrorText] = useState("");

    {/* made with help of AI (error name in the field) */}
async function handleSubmit(event) {
  event.preventDefault();

  const data = new FormData(event.target);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const company = data.get("company").trim();
  const message = data.get("message").trim();

  const missing = [];
  if (!name) missing.push("name");
  if (!email) missing.push("work email");
  if (!company) missing.push("company");

  if (missing.length > 0) {
    setErrorText("Please fill in: " + missing.join(", ") + ".");
    setStatus("error");
  } else if (!email.includes("@")) {
    setErrorText("Enter a work email, for example name@company.com");
    setStatus("error");
  } else {
    setStatus("sending");
    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("sent");
    } catch {
      setErrorText("Something went wrong. Please try again.");
      setStatus("error");
    }
  }
}

  return (
    <section className={styles.page}>
      <Image
        src="/images/sun.png"
        alt=""
        width={180}
        height={180}
        className={styles.sun}
      />
      <h1>Book a demo</h1>

      {status === "sent" ? (
        <div className={styles.thanks}>
          <h2>Thank you!</h2>
          <p>
            We will be in touch soon to agree a time for your demo.
          </p>
           <Button href="/" variant="secondary">Back to Home</Button>
        </div>
      ) : (
        <>
          <p className={styles.intro}>
            Leave your details and we will contact you to agree a time for a short demo
          </p>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {status === "error" && (
              <p className={styles.error} role="alert">
               {errorText}
              </p>
            )}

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

           <button type="submit" className={styles.submit} disabled={status === "sending"}>Send request</button>
          </form>

          <p className={styles.note}>
            * required<br />
            We use your details only to contact you about the demo
          </p>
        </>
      )}
    </section>
  );
}