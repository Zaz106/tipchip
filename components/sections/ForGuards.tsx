import { forGuards } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { BadgeIcon, LockIcon, RandIcon } from "@/components/ui/Icons";
import styles from "./ForGuards.module.css";

const icons = [RandIcon, LockIcon, BadgeIcon];
const DAYS = Array.from({ length: 28 }, (_, i) => i + 1);

export function ForGuards() {
  const { calendar } = forGuards;
  const tipDays = new Set(calendar.tipDays);

  return (
    <section className="section" id="guards" aria-labelledby="guards-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <p className="eyebrow">{forGuards.eyebrow}</p>
          <h2 id="guards-title" className="displayTitle">
            {forGuards.title[0]}
            <br />
            <span className="highlight">{forGuards.title[1]}</span>
          </h2>

          <ul className={styles.points}>
            {forGuards.points.map((point, i) => {
              const Icon = icons[i];
              return (
                <Reveal as="li" key={point.title} delay={i * 100} className={styles.point}>
                  <span className={styles.icon}>
                    <Icon size={20} />
                  </span>
                  <span className={styles.pointTitle}>{point.title}</span>
                  <span className={styles.pointNote}>{point.note}</span>
                </Reveal>
              );
            })}
          </ul>

          <a href={forGuards.cta.href} className="btn btnSecondary">
            {forGuards.cta.label}
          </a>
        </div>

        <Reveal className={styles.calendar} variant="pop">
          <div className={styles.calHead}>
            <h3 className={`titleText ${styles.calTitle}`}>{calendar.title}</h3>
            <span className={styles.tag}>{calendar.tag}</span>
          </div>
          <ol className={styles.days} aria-label={`${tipDays.size} of ${DAYS.length} days with tips`}>
            {DAYS.map((day) => {
              const tipped = tipDays.has(day);
              return (
                <li
                  key={day}
                  className={tipped ? styles.dayTipped : styles.day}
                  style={{ ["--i" as string]: day }}
                  aria-hidden="true"
                >
                  {day}
                </li>
              );
            })}
          </ol>
          <p className={styles.total}>
            <span className={styles.totalValue}>{calendar.total}</span>
            <span className={styles.totalNote}>{calendar.totalNote}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
