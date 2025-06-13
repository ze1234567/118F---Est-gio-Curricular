/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Main gold colors
        gold: {
          light: "#F8D07C",
          DEFAULT: "#F5BE39",
          dark: "#C2860A",
          shadow: "#E4A50C",
          button: "#F5BE39",
          hover: "#E4A50C",
          transparent: "rgba(245, 190, 57, 0.08)",
          gradient: {
            from: "#C2860A",
            to: "#F8D07C",
          },
        },
        // Background colors
        background: {
          light: "#FFFFFF",
          DEFAULT: "#F8F8F8",
          card: "rgba(245, 190, 57, 0.08)",
        },
        // Text colors
        text: {
          primary: "#000000",
          secondary: "#838383",
          light: "#FFFFFF",
          muted: "rgba(0, 0, 0, 0.2)",
        },
        // Button colors
        button: {
          white: "#FFFFFF",
          gray: "#EAEAEA",
          border: "#CCCCCC",
        },
        // Gradient text colors (for background-clip)
        gradient: {
          dark: {
            from: "#1E1C15",
            to: "#0E0D0A",
          },
        },
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(270deg, #C2860A 26.97%, #F8D07C 74.31%)",
        "dark-gradient":
          "linear-gradient(180deg, #1E1C15 25.18%, #0E0D0A 100%)",
        "button-highlight":
          "linear-gradient(0deg, rgba(255, 219, 143, 0.03), rgba(255, 219, 143, 0.03))",
      },
      boxShadow: {
        "gold-button":
          "0px 2px 0px #E4A50C, inset 0px 14px 19.5px rgba(251, 228, 173, 0.54)",
        "white-button":
          "0px 13px 10.4px -12px rgba(84, 84, 84, 0.05), inset 0px 4px 4px rgba(255, 235, 191, 0.09)",
        "gray-button": "0px 13px 10.4px -12px rgba(0, 0, 0, 0.18)",
        card: "0px 13px 5.2px -9px rgba(0, 0, 0, 0.05)",
      },
      fontFamily: {
        beVietnam: ['"Be Vietnam Pro"', "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
