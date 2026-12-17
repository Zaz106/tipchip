import styles from "./Logo.module.css";

/**
 * The tipchip wordmark. STAND-IN: redrawn as strokes from the purple PNG
 * (Dec 2026) until the final vector files arrive. Swap the paths for the
 * delivered SVG; colour comes from --logo in globals.css.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1818 550"
      data-brand="wordmark"
      className={[styles.wordmark, className].filter(Boolean).join(" ")}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="96" strokeLinecap="round">
        {/* t */}
        <path d="M49 48V275" />
        <path d="M216 162H162A113.5 113.5 0 1 0 243.6 353.8" />
        {/* i */}
        <path d="M358 162V389" />
        {/* p */}
        <circle cx="587" cy="275" r="113.5" />
        <path d="M473.5 275V502" />
        {/* c */}
        <path d="M970.3 194.7A113.5 113.5 0 1 0 970.3 355.3" />
        {/* h */}
        <path d="M1085 48V330" />
        <path d="M1085 275A113 113 0 0 1 1311 275V389" />
        {/* i */}
        <path d="M1427 162V389" />
        {/* p */}
        <circle cx="1656" cy="275" r="113.5" />
        <path d="M1542.5 275V502" />
      </g>
      <g fill="currentColor">
        <circle cx="358" cy="49" r="48" />
        <circle cx="1427" cy="49" r="48" />
      </g>
      {/* ™ */}
      <path
        d="M1737 68H1761M1749 68V110M1772 110V68L1792 98L1812 68V110"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Header and footer logo: the wordmark as a link back to the top. */
export function Logo({ href = "#top", className }: { href?: string; className?: string }) {
  return (
    <a href={href} className={[styles.logo, className].filter(Boolean).join(" ")} aria-label="tipchip, back to top">
      <Wordmark />
    </a>
  );
}
