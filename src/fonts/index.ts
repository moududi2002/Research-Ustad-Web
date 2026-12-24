import localFont from "next/font/local";

/* The font files ship with the project (SIL Open Font License), so neither
   a build nor a visitor has to contact Google Fonts. */
const baskerville = localFont({
  src: "./libre-baskerville-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-ru-baskerville",
  adjustFontFallback: "Times New Roman",
});

/** Only journal names are set in it, so it is fetched when one is on the page. */
const baskervilleItalic = localFont({
  src: "./libre-baskerville-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-ru-baskerville-italic",
  adjustFontFallback: "Times New Roman",
  preload: false,
});

const manrope = localFont({
  src: "./manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-ru-manrope",
});

const plex = localFont({
  src: "./ibm-plex-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-ru-plex",
  preload: false,
});

export const fontVariables = [baskerville.variable, baskervilleItalic.variable, manrope.variable, plex.variable].join(" ");
