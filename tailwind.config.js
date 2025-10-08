/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./apps/**/*.{html,ts}",
    "./shared/**/*.{html,ts,scss}",
  ],
  theme: {
    extend: {
      fontFamily: {
        segoe: ["Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "fs-15": "var(--fs_15)",
        "fs-32": "var(--fs_32)",
      },
      colors: {
        "color-content-76": "var(--color-content_76)",
      },
    },
  },
  plugins: [],
}