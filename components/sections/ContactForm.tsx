"use client";

import { type FormEvent } from "react";
import { contact, forPartners } from "@/lib/content";
import styles from "./ContactForm.module.css";

/**
 * No backend yet: submitting opens the visitor's email app with the message filled in.
 * Swap handleSubmit for a real endpoint when one exists.
 */
export function ContactForm() {
  const { form } = forPartners;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const company = get("company");
    const subject = `tipchip for ${company}`;
    const body = [
      `Name: ${get("name")}`,
      `Centre or company: ${company}`,
      `Reply to: ${get("reply")}`,
      "",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} id="contact">
      <h3 className="titleText">{form.title}</h3>

      <div className={styles.field}>
        <label htmlFor="cf-name">{form.fields.name}</label>
        <input id="cf-name" name="name" autoComplete="name" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="cf-company">{form.fields.company}</label>
        <input id="cf-company" name="company" autoComplete="organization" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="cf-reply">{form.fields.reply}</label>
        <input id="cf-reply" name="reply" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="cf-message">{form.fields.message}</label>
        <textarea id="cf-message" name="message" rows={3} />
      </div>

      <button type="submit" className={`btn btnPrimary ${styles.submit}`}>
        {form.submit}
      </button>
      <p className={styles.note}>{form.note}</p>
    </form>
  );
}
