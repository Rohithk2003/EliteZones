import type {Config} from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                homenaje: ["Homenaje", "helvetica"],
                handsiliguri: ["Hind Siliguri", "helvetica"],
                ropasans: ["Ropa Sans", "helvetica"],
                inter: ["Inter", "helvetica"],
                openSans: ["Open Sans", "helvetica"],
                SairaSencil: ["Saira Stencil One", "helvetica"],
                jaldi: ["Jaldi", "Serif"],
                roboto: ["Roboto", "sans-serif"],
                poppins: ["Poppins", "sans-serif"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
