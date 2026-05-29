/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          900: "#1e3a8a",
        },
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
      },
      animation: {
        "slide-in": "slideIn 0.2s ease-out",
        "fade-in":  "fadeIn 0.2s ease-out",
      },
      keyframes: {
        slideIn: { from:{ opacity:0, transform:"translateX(20px)" }, to:{ opacity:1, transform:"translateX(0)" } },
        fadeIn:  { from:{ opacity:0 }, to:{ opacity:1 } },
      },
    },
  },
  plugins: [],
};
