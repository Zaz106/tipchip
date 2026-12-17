"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { tipDemo } from "@/lib/content";
import { TickIcon, VerifiedIcon } from "@/components/ui/Icons";
import styles from "./TipCard.module.css";

type Choice = number | "other";

/**
 * A playful, non-transactional preview of the tip page. Nothing is sent anywhere.
 * The card never changes height: "Other" turns the big amount into an input in
 * the same fixed-size stage, so the hero around it doesn't jump.
 */
export function TipCard() {
  const [choice, setChoice] = useState<Choice>(tipDemo.defaultAmount);
  const [custom, setCustom] = useState("50");
  const [confirmed, setConfirmed] = useState(false);
  const customId = useId();

  const customValue = Math.max(0, Math.min(9999, parseInt(custom, 10) || 0));
  const amount = choice === "other" ? customValue : choice;
  const name = tipDemo.guardName;

  const pick = (next: Choice) => {
    setChoice(next);
    setConfirmed(false);
  };

  return (
    <div className={styles.card}>
      <div className={styles.chips} role="radiogroup" aria-label="Tip amount">
        {tipDemo.amounts.map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={choice === value}
            className={styles.chip}
            onClick={() => pick(value)}
          >
            R{value}
          </button>
        ))}
        <button
          type="button"
          role="radio"
          aria-checked={choice === "other"}
          className={styles.chip}
          onClick={() => pick("other")}
        >
          Other
        </button>
      </div>

      <div className={styles.stage}>
        <span className={styles.blob} aria-hidden="true" />
        {confirmed ? (
          <div className={styles.success} role="status">
            <span className={styles.tick}>
              <TickIcon size={30} />
            </span>
            <p className={styles.thanks}>{tipDemo.thanks}</p>
            <p className={styles.demoNote}>{tipDemo.demoNote}</p>
          </div>
        ) : choice === "other" ? (
          <div className={styles.custom}>
            <label htmlFor={customId} className={styles.customLabel}>
              Your amount
            </label>
            <div className={styles.customField}>
              <span aria-hidden="true">R</span>
              <input
                id={customId}
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                autoComplete="off"
                value={custom}
                style={{ ["--chars" as string]: Math.max(1, custom.length) }}
                onChange={(e) => setCustom(e.target.value.replace(/\D/g, "").slice(0, 4))}
              />
            </div>
          </div>
        ) : (
          <p className={styles.amount} key={amount} aria-live="polite">
            R{amount}
          </p>
        )}
      </div>

      <p className={styles.fee}>
        R{amount} tip + R{tipDemo.fee} tipchip fee. <strong>{name} gets the full R{amount}.</strong>
      </p>

      <div className={styles.guard}>
        <Image
          src="/images/guards/sipho.webp"
          alt=""
          width={96}
          height={96}
          className={styles.avatar}
        />
        <span className={styles.guardText}>
          <strong>{name}</strong>
          <span>{tipDemo.guardRole}</span>
        </span>
        <span className={styles.verified}>
          <VerifiedIcon />
          Verified
        </span>
      </div>

      {confirmed ? (
        <button type="button" className={`btn btnSecondary ${styles.confirm}`} onClick={() => setConfirmed(false)}>
          Try again
        </button>
      ) : (
        <button
          type="button"
          className={`btn btnPrimary ${styles.confirm}`}
          onClick={() => setConfirmed(true)}
          disabled={amount === 0}
        >
          {tipDemo.confirmLabel}
        </button>
      )}
    </div>
  );
}
