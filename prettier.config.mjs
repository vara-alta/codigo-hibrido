// cjs extesion file used (Tailwind v4, Next.js 15+)
/** @type {import("prettier".Config)} */
const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindStyleSheet: "./src/app/globals.css", // for defined custom utilities and themes in global stylesheet
  semi: true,
  singleQuote: false,
  trailingComma: "es5",
  tabWidth: 2,
  printWidth: 100,
};

export default config;
