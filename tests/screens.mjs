/**
 * The screen classes the site is built and checked for (browser windows in CSS px).
 * Kept in one place so the design tests and the screenshot script agree.
 *
 * Below 1920 the layout steps at fixed breakpoints (see SITE.md).
 * Above 1920 the whole page scales with the root font size, so 2K, 3K and 4K
 * show the 1920 layout, bigger.
 */
export const SCREENS = [
  { name: "4k", width: 3840, height: 2030 },
  { name: "3k", width: 2880, height: 1490 },
  { name: "2k", width: 2560, height: 1310 },
  { name: "1920", width: 1920, height: 950 },
  { name: "1600", width: 1600, height: 770 },
  { name: "1440", width: 1440, height: 800 },
  { name: "1200", width: 1200, height: 700 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "420", width: 420, height: 860 },
  { name: "390", width: 390, height: 844 },
  { name: "320", width: 320, height: 568 },
];

/** Breakpoints: each number is the first width of its tier (media queries use `width < N`). */
export const BREAKPOINTS = [1600, 1440, 1200, 1024, 768, 420, 390, 320];
