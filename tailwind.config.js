/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./apps/**/*.{html,ts}", // Scan all html and ts files within the apps folder
    "./shared/**/*.{html,ts}", // Scan all html and ts files within the shared folder
  ],
  plugins: [],
  theme: {
    extend: {
      fontFamily: {
        // Adds a custom font family called 'segoe'
        'segoe': ['Segoe UI', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'fs-15': 'var(--fs_15)',
        'fs-32': 'var(--fs_32)',
      },
      colors: {
        'color-content-76': 'var(--color-content_76)',
      }
    },
  }
}