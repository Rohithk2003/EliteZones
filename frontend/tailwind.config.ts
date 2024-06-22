import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./Components/**/*.{js,ts,jsx,tsx,mdx}",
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
				imfell: ["IM Fell Great Primer", "serif"],
			},
		},
	},
	plugins: [],
};
export default config;
