import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary_text: "",
      },
      fontFamily: {
        inter: ["Inter", "helvetica"],
        openSans: ["Open Sans", "helvetica"],
        jaldi: ["Jaldi", "Serif"],
        roboto: ["Roboto", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        imfell: ["IM Fell Great Primer", "serif"],
        sans: ["Source Sans 3", "serif"],
        saira: ['Saira Stencil One', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
