import { pilot } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SmileMark } from "@/components/ui/SmileMark";
import styles from "./Pilot.module.css";

export function Pilot() {
  return (
    <section className="section" id="pilot" aria-labelledby="pilot-title">
      <div className="container">
        <p className="eyebrow">{pilot.eyebrow}</p>
        <Reveal className={styles.banner}>
          <SmileMark variant="plain" size={18.75} className={styles.bigSmile} />

          <div className={styles.top}>
            <p className={styles.label}>{pilot.label}</p>
            <span className={styles.badge}>{pilot.badge}</span>
          </div>

          <h2 id="pilot-title" className={styles.dates}>
            <span className="visuallyHidden">The pilot runs from 18 January to 14 February {pilot.year}</span>
            <span aria-hidden="true">
              {pilot.start}
              <span className={styles.dash}>–</span>
              {pilot.end}
              <span className={styles.year}>{pilot.year}</span>
            </span>
          </h2>

          <div className={styles.bottom}>
            <ul className={styles.sites} aria-label="Pilot sites">
              {pilot.sites.map((site) => (
                <li key={site} className={styles.site}>
                  {site}
                </li>
              ))}
            </ul>
            <p className={styles.callout}>{pilot.callout}</p>
          </div>

          <ol className={styles.timeline}>
            {pilot.timeline.map((step, i) => (
              <li key={step.what} className={styles.stage} data-current={i === 1}>
                <span className={styles.stageWhen}>{step.when}</span>
                <span className={styles.stageWhat}>{step.what}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
