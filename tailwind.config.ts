import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0D5C45",
        secondary: "#FFB443",
        success: "#2E8B57",
        warning: "#FF8C42",
        danger: "#E63946",
        info: "#4A90E2",
        "dark-bg": "#0A0F0D",
        "card-bg": "#1A1F1D",
        "sidebar-bg": "#0D1210",
        "primary-text": "#E8EDE9",
        "secondary-text": "#8A9A8F",
        "border-color": "#2A3A32",
        background: "#0A0F0D",
        foreground: "#E8EDE9",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
