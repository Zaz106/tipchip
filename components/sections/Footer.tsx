import { footer } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo className={styles.logo} />
          <span className={styles.slogan}>{footer.slogan}</span>
        </div>
        <p className={styles.meta}>
          {footer.copyright}
          <span aria-hidden="true"> · </span>
          <a href={footer.privacy.href}>{footer.privacy.label}</a>
        </p>
      </div>
    </footer>
  );
}
