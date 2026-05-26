/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        hirsch: {
          navy: "#0A2756",
          "navy-deep": "#061a3d",
          "navy-soft": "#1a3a6e",
          "navy-fade": "#e8ecf4",
          red: "#C8102E",
          "red-soft": "#fde8eb",
          gold: "#C9A961",
          cream: "#FAF7F2",
          ink: "#0f172a",
          muted: "#64748b",
          "muted-2": "#94a3b8",
          line: "#e2e8f0",
          "line-soft": "#f1f5f9",
          surface: "#ffffff",
          bg: "#f8fafc",
        },
        chart: {
          a: "#0A2756",
          b: "#1a3a6e",
          c: "#3b5998",
          d: "#7a92c4",
          e: "#C8102E",
          f: "#e85a73",
          g: "#0f8a5f",
          h: "#22c55e",
        },
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
