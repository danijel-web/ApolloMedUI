/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./apps/**/*.{html,ts}", // Scan all html and ts files within the apps folder
    "./shared/**/*.{html,ts}", // Scan all html and ts files within the shared folder
  ],
  plugins: [],
}