/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#EA6A77",
        sidebar: "#272A32",
        sidebarHover: "#343944",
        sidebarMuted: "#404653",
        background: "#F7F7F7",
        card: "#FFFFFF",
        border: "#E3E3E3",
        mutedText: "#999999",
      },
    },
  },
  plugins: [],
};
