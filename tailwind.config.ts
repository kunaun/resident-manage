import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { brand: { 50: "#e8f8f6", 500: "#159b98", 700: "#087b79" } } } },
  plugins: []
};
export default config;
