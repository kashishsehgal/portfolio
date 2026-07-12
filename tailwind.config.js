/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        pink: "var(--pink)",
        "pink-deep": "var(--pink-deep)",
        "pink-soft": "var(--pink-soft)",
        leaf: "var(--leaf)",
        "leaf-soft": "var(--leaf-soft)",
        mustard: "var(--mustard)",
        "mustard-soft": "var(--mustard-soft)",
        sky: "var(--sky)",
        "sky-soft": "var(--sky-soft)",
        card: "var(--card)"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"]
      },
      boxShadow: {
        pop: "5px 5px 0 var(--ink)",
        "pop-lg": "8px 8px 0 var(--ink)"
      },
      backgroundImage: {
        grid: "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)"
      },
      backgroundSize: {
        grid: "28px 28px"
      },
      borderRadius: {
        card: "16px"
      }
    }
  },
  plugins: []
};
