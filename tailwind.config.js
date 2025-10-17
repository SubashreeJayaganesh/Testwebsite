/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "selector",
  content: [
    ".src/app/**/*.{js,ts,jsx,tsx,mdx}",

    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Note: If you are using the old Pages Router, you might still need this:
    // "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // You can add custom colors, fonts, spacing, etc., here
    },
  },

  plugins: [
    // Add any official or custom Tailwind plugins here
  ],
};
