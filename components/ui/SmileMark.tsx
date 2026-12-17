import styles from "./SmileMark.module.css";

type Props = {
  /** Rendered size in rem (so it scales above 1920). */
  size?: number;
  /** "badge": the full mark, light features on a --logo circle. "plain": the features alone, in currentColor. */
  variant?: "badge" | "plain";
  className?: string;
  title?: string;
};

/**
 * The winking smile mark. STAND-IN: redrawn from the purple PNG (Dec 2026)
 * until the final vector file arrives; keep the props when swapping it.
 */
export function SmileMark({ size = 2.5, variant = "badge", className, title }: Props) {
  const labelled = Boolean(title);
  const feature = variant === "badge" ? "#f2f0fa" : "currentColor";
  return (
    <svg
      viewBox="0 0 1000 1000"
      data-brand="mark"
      className={[styles.mark, className].filter(Boolean).join(" ")}
      style={{ width: `${size}rem`, height: `${size}rem` }}
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {variant === "badge" && <circle cx="500" cy="500" r="500" fill="var(--logo)" />}
      <circle cx="334" cy="320" r="95" fill={feature} />
      <g fill="none" stroke={feature} strokeLinecap="round">
        <path d="M608 350A96 96 0 0 1 773 350" strokeWidth="56" />
        <path d="M214 500A286 286 0 0 0 786 500" strokeWidth="106" />
      </g>
    </svg>
  );
}
