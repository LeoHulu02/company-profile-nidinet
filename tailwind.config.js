/**
 * Tailwind Configuration for NIDINET
 * Custom palette and fonts matching brand: Earth (brown), Leaf (green), Sea (blue)
 */
module.exports = {
  content: ["./*.html", "./main.js"],
  theme: {
    extend: {
      colors: {
        earth: {
          DEFAULT: "#5C4033",
          50: "#F5F0EE",
          100: "#EAE2DE",
          200: "#D6C4BD",
          300: "#C0A69C",
          400: "#A9877A",
          500: "#8F6F62",
          600: "#75564A",
          700: "#5C4033",
          800: "#463125",
          900: "#312218"
        },
        leaf: {
          DEFAULT: "#2F9E44"
        },
        sea: {
          DEFAULT: "#0EA5E9"
        }
      },
      fontFamily: {
        sans: [
          "Poppins",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "Noto Sans",
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol"
        ]
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1rem",
          md: "1.5rem",
          lg: "2rem",
          xl: "2rem"
        }
      }
    }
  }
};