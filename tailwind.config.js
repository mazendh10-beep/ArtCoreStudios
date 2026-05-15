/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050506",
        charcoal: "#121216",
        graphite: "#1c1c22",
        bone: "#f4efe6",
        mist: "#c9c3b8",
        crimson: "#9f2633",
        ember: "#d75f4a",
        spectral: "#7f8eac",
        glacial: "#7fb8d5",
        moss: "#9ca66c",
      },
      fontFamily: {
        display: [
          "Neue Haas Grotesk Display",
          "Space Grotesk",
          "Inter",
          "ui-sans-serif",
          "system-ui",
        ],
        body: ["Inter", "Avenir Next", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        "soft-glow": "0 0 48px rgba(215, 95, 74, 0.16)",
        "cool-glow": "0 0 54px rgba(127, 184, 213, 0.14)",
      },
    },
  },
  plugins: [],
};
