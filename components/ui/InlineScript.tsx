"use client";

/**
 * A script that runs during HTML parsing, before first paint (see Next's
 * "Preventing flash before hydration" guide). The type swap avoids React's
 * dev warning about rendering <script> tags on the client.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
