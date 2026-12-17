"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ArrowIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { nav } from "@/lib/content";
import styles from "./Nav.module.css";

/** Below this width the links and Contact us move into the full-screen menu (matches Nav.module.css). */
const MENU_QUERY = "(width < 1024px)";

export function Nav() {
  const headerRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) burgerRef.current?.focus();
  }, []);

  // Hide on scroll down, show on scroll up. Always shown near the top and while the menu is open.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const headerH = headerRef.current?.offsetHeight ?? 88;
      setScrolled(y > 8);
      if (y <= headerH) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      if (Math.abs(y - lastY) > 6 || y <= headerH) lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // While the menu is open: lock page scroll, close on Escape, keep Tab inside the header.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("is-locked");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close(true);
        return;
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      const focusable = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // Widening past the menu breakpoint (rotating a tablet) closes the menu.
    const mq = window.matchMedia(MENU_QUERY);
    const onChange = () => {
      if (!mq.matches) close();
    };

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      root.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open, close]);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      data-scrolled={scrolled || open}
      data-hidden={hidden && !open}
      data-open={open}
    >
      <nav className={styles.bar} aria-label="Main">
        <Logo className={styles.logo} />

        <ul className={styles.links}>
          {nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a href={nav.cta.href} className={`btn btnPrimary btnSmall ${styles.cta}`}>
          {nav.cta.label}
        </a>

        <button
          ref={burgerRef}
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Tapping anywhere in the menu that isn't a link closes it. */}
      <div
        id="site-menu"
        className={styles.menu}
        data-open={open}
        aria-hidden={!open}
        inert={!open}
        onClick={(e) => {
          if (!(e.target as Element).closest("a, button")) close();
        }}
      >
        <div className={styles.menuInner}>
          <ol className={styles.menuLinks}>
            {nav.links.map((link, i) => (
              <li key={link.href} style={{ ["--i" as string]: i }}>
                <a href={link.href} onClick={() => close()}>
                  <span className={styles.menuNumber} aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className={styles.menuLabel}>{link.label}</span>
                  <ArrowIcon className={styles.menuArrow} />
                </a>
              </li>
            ))}
          </ol>

          <div className={styles.menuFoot} style={{ ["--i" as string]: nav.links.length }}>
            <a
              href={nav.cta.href}
              className={`btn btnPrimary ${styles.menuCta}`}
              onClick={() => close()}
            >
              {nav.cta.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
