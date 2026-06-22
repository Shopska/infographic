interface AuroraLogoProps {
  /** "on-yellow" = white bubble behind the A (used when the logo sits on the
   * brand yellow background — the main variant per brand guideline). */
  variant?: "on-yellow" | "on-white";
  /** Height of the wordmark in px; width scales automatically. */
  height?: number;
  className?: string;
}

const LOGO_SRC: Record<NonNullable<AuroraLogoProps["variant"]>, string> = {
  "on-yellow": "/brand/aurora-logo-on-yellow.png",
  "on-white": "/brand/aurora-logo-on-white.png",
};

/**
 * Real Aurora wordmark, cropped directly from the brand guideline
 * (public/brand/2026-06-15 17.15.31.jpg, "1.1. Логотип" page) with the
 * background chroma-keyed to transparent — not a CSS recreation, so it's
 * pixel-identical to what's in the brand book.
 */
export function AuroraLogo({ variant = "on-yellow", height = 90, className = "" }: AuroraLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- rendered by Puppeteer, not the Next.js image pipeline
    <img src={LOGO_SRC[variant]} alt="Аврора Мультимаркет" className={className} style={{ height, width: "auto" }} />
  );
}
