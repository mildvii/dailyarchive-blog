import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}", "./content/**/*.md"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        surface: "#F5F8F6",
        "surface-2": "#EAF1EE",
        ink: "#12201C",
        "ink-soft": "#43524C",
        "ink-mute": "#6E7C76",
        line: "#E1E8E4",
        brand: "#0B5A4A",
        "brand-dark": "#073F34",
        "brand-tint": "#E7F2EE",
        amber: "#B45309",
        "amber-tint": "#FDF1E3",
        subsidy: "#0B5A4A",
        tax: "#9A4A0B",
        money: "#1D4ED8",
        life: "#6D28D9",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "Noto Sans KR",
          "Roboto",
          "sans-serif",
        ],
      },
      maxWidth: {
        shell: "1180px",
        prose: "720px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(18, 32, 28, 0.04), 0 8px 24px -18px rgba(18, 32, 28, 0.25)",
      },
      borderRadius: {
        xl2: "18px",
      },
    },
  },
  plugins: [],
};

export default config;
