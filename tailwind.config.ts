import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#071F3D",
        royal: "#165DFF",
        gold: "#F4B400",
        slate: "#1E293B",
        mist: "#F4F7FB"
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "Arial", "sans-serif"]
      },
      boxShadow: {
        card: "0 12px 40px rgba(7,31,61,.08)",
        navy: "0 18px 50px rgba(7,31,61,.24)"
      }
    }
  },
  plugins: []
} satisfies Config;
