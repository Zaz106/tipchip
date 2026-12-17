import { forPartners } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import styles from "./ForPartners.module.css";

export function ForPartners() {
  return (
    <section className={`section ${styles.section}`} id="partners" aria-labelledby="partners-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <p className="eyebrow">{forPartners.eyebrow}</p>
          <h2 id="partners-title" className="displayTitle">
            {forPartners.titleLead} <span className="highlight">{forPartners.titleHighlight}</span>
          </h2>
          <p className={`leadText ${styles.body}`}>{forPartners.body}</p>
          <ul className={styles.benefits}>
            {forPartners.benefits.map((benefit, i) => (
              <Reveal as="li" key={benefit} variant="pop" delay={i * 70} className={styles.benefit}>
                {benefit}
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
