import { Montserrat } from "next/font/google";

// Body / label font — matches brand guideline exactly (references/.../17.16.07.jpg).
export const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

// Heading / big-number font. The brand guideline (references/.../17.16.07.jpg)
// names exactly two approved fonts — TT Rounds Black and Montserrat. The real
// heading font is "TT Rounds Black", the Black weight of TT Rounds (Neue) by
// TypeType (typetype.org/fonts/tt-rounds-neue), designer Ivan Gladkikh —
// a paid commercial font (single style from $47.99, full family from $549),
// not the unrelated free "Rounds Black" by Jovanny Lemonad found on font
// download sites, which is a different typeface and likely has no Cyrillic.
// No licensed files are in this repo yet, so rather than substitute an
// unapproved third font, headings use Montserrat at its heaviest weight
// (900, "Montserrat Black") until the team provides licensed TT Rounds Black
// files (woff2/otf). To swap in the real font once available: drop the files
// in public/fonts/, replace this export with next/font/local pointing at
// them, and keep the `--font-heading` CSS variable name so templates and
// components using `font-heading` don't need to change.
export const headingFont = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["700", "800", "900"],
  variable: "--font-heading",
  display: "swap",
});

export const fontVariables = `${montserrat.variable} ${headingFont.variable}`;
