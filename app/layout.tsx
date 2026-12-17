import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { InlineScript } from "@/components/ui/InlineScript";
import "./globals.css";

// Headings and display numerals. Placeholder until Blain picks the final display font (doc 06).
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// Paragraphs, links, buttons and form text.
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tipchip.co.za"),
  title: "tipchip · No More NextTimeMyMan!",
  description:
    "Tip your car guard with your phone. Scan, pick an amount, done. No cash, no app, no sign-up. The guard keeps every rand.",
  openGraph: {
    title: "tipchip · No More NextTimeMyMan!",
    description: "No cash? No problem. Tip your car guard with your phone. The guard keeps every rand.",
    url: "https://tipchip.co.za",
    siteName: "tipchip",
    locale: "en_ZA",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/**
 * A refresh always starts at the top. Without this the browser restores its own
 * guess at the old scroll position (it landed ~30px down), and a #section left in
 * the URL by a nav link would jump there instead.
 */
const START_AT_TOP = `history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${jakarta.variable} ${manrope.variable}`}>
      <body>
        <InlineScript html={START_AT_TOP} />
        {children}
      </body>
    </html>
  );
}
