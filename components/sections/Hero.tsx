import { hero } from "@/lib/content";
import { Smoke } from "@/components/ui/Smoke";
import { TipCard } from "./TipCard";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} id="top">
      <Smoke />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            <span className={styles.titleLine}>{hero.titleLead}</span>{" "}
            <span className={styles.titleLine}>
              <span className="highlight">{hero.titleHighlight}</span>
            </span>
          </h1>

          <p className={styles.body}>
            {hero.body} <strong>{hero.bodyStrong}</strong>
          </p>

          <div className={styles.actions}>
            <a href={hero.primary.href} className="btn btnPrimary">
              {hero.primary.label}
            </a>
            <a href={hero.secondary.href} className="btn btnSecondary">
              {hero.secondary.label}
            </a>
          </div>
        </div>

        <div className={styles.cardWrap} id="try">
          <span className={`${styles.sticker} ${styles.stickerOne}`} aria-hidden="true">
            +R20
          </span>
          <span className={`${styles.sticker} ${styles.stickerTwo}`} aria-hidden="true">
            no cash? no stress
          </span>
          <TipCard />
        </div>
      </div>
    </section>
  );
}
