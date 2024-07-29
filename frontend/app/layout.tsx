import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/app/context/AuthProvider";
import Navbar from "@/components/Navigation/Navbar";
import Footer from "@/components/Footer/Footer";
// import { ReduxProvider } from "@/app/redux/provider";
import { GeistSans } from "geist/font/sans";
import "react-multi-carousel/lib/styles.css";

const inter = Inter({ subsets: ["latin"] });
import { GeistMono } from "geist/font/mono";
export const metadata: Metadata = {
	// metadataBase: new URL(""),//add the link after deploying the website
	// title: "Houses , plots, villas and flats for sale in bangalore",
	title: {
		default: "Houses , plots, villas and flats for sale in bangalore",
		template: "%s | Houses , plots, villas and flats for sale in bangalore",
	},
	description:
		"- Discover properties for sale in Bangalore - houses, plots, villas, and flats. Find your dream home with our extensive listings today!",
	openGraph: {
		title: "Houses , plots, villas and flats for sale in bangalore",
		description:
			"- Discover properties for sale in Bangalore - houses, plots, villas, and flats",
		url: " https://elitezones-rohithk2003-rohithk2003s-projects.vercel.app/ ",
		type: "website",
		locale: "en_IN",
		siteName: "Elite-Zones",
	},
};
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${inter.className} ${GeistMono.variable} ${GeistSans.variable} relative`}
			>
				<AuthProvider>
					<Navbar />
					{children}
					<Footer />
				</AuthProvider>
			</body>
		</html>
	);
}
