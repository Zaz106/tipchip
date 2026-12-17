import { contact, sayHello } from "@/lib/content";
import { MailIcon, WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./SayHello.module.css";

export function SayHello() {
  return (
    <section className={`section ${styles.section}`} id="hello" aria-labelledby="hello-title">
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 id="hello-title" className={styles.title}>
            Say <span className="highlight">hello.</span>
          </h2>
          <p className={`leadText ${styles.body}`}>{sayHello.body}</p>
        </div>
        <div className={styles.actions}>
          <a
            href={`https://wa.me/${contact.whatsappNumber}`}
            className="btn btnPrimary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            {contact.whatsappLabel}
          </a>
          <a href={`mailto:${contact.email}`} className="btn btnSecondary">
            <MailIcon />
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
