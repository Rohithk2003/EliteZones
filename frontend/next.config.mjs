/** @type {import('next').NextConfig} */
const nextConfig = {
	swcMinify: true,
	transpilePackages: ["geist"],
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "127.0.0.1",
				port: "8000",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "reiddd.pythonanywhere.com",
				port: "",
				pathname: "/**",
			},
		],
	},
};

export default nextConfig;
