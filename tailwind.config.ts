import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        serif: ["Newsreader", "Georgia", "Cambria", "Times New Roman", "serif"],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        paper: "#FAF8F5",
        surface: "#FFFFFF",
        inset: "#F3F0EA",
        rule: "#E2DED6",
        ink: {
          DEFAULT: "#14171F",
          secondary: "#434956",
          muted: "#525965",
        },
        accent: {
          DEFAULT: "#1D4ED8",
          hover: "#1E40AF",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
