import { whyItWorks } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./WhyItWorks.module.css";

const tones = [styles.lime, styles.ink, styles.purple];

export function WhyItWorks() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="why-title">
      <div className="container">
        <p className="eyebrow">{whyItWorks.eyebrow}</p>
        <h2 id="why-title" className={`displayTitle ${styles.title}`}>
          {whyItWorks.title}
        </h2>
        <ul className={styles.circles}>
          {whyItWorks.stats.map((stat, i) => (
            <Reveal as="li" key={stat.value} variant="pop" delay={i * 120} className={`${styles.circle} ${tones[i]}`}>
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
