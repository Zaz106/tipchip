import { howItWorks } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { QrIcon, ShieldIcon, TickIcon } from "@/components/ui/Icons";
import styles from "./HowItWorks.module.css";

function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className={styles.qr}>
        <QrIcon size={72} />
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.miniChips} aria-hidden="true">
        <span>R10</span>
        <span data-active="true">R20</span>
        <span>R30</span>
      </div>
    );
  }
  return (
    <div className={styles.paid} aria-hidden="true">
      <span className={styles.paidTick}>
        <TickIcon size={22} />
      </span>
      Tipped
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className={`section ${styles.section}`} id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <p className="eyebrow">{howItWorks.eyebrow}</p>
        <h2 id="how-title" className={`displayTitle ${styles.title}`}>
          {howItWorks.title.map((word, i) => (
            <span key={word} className={i === howItWorks.title.length - 1 ? "highlight" : undefined}>
              {word}
              {i < howItWorks.title.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>

        <ol className={styles.steps}>
          {howItWorks.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 120} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                0{i + 1}
              </span>
              <StepVisual index={i} />
              <h3 className={`titleText ${styles.stepTitle}`}>
                <span className="visuallyHidden">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className={styles.stepBody}>{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <p className={styles.safety}>
          <ShieldIcon size={22} />
          {howItWorks.safety}
        </p>
      </div>
    </section>
  );
}
