import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { locales } from "./src/locales.js";

const locale = process.env.VITE_LOCALE === "ja" ? "ja" : "ko";
const t = locales[locale];

// Stamps <html lang> and <title> for the locale this build targets.
const htmlLocale = () => ({
  name: "html-locale",
  transformIndexHtml: (html) =>
    html
      .replace("%LANG%", locale)
      .replace("%TITLE%", t.title)
      .replace("%DESCRIPTION%", t.description)
      .replace("%FONT_HREF%", t.fontHref),
});

export default defineConfig({
  plugins: [react(), tailwindcss(), htmlLocale()],
  define: { __LOCALE__: JSON.stringify(locale) },
});
