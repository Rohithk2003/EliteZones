import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/app/context/AuthProvider";
import Navbar from "@/components/Navigation/Navbar";
import Footer from "@/components/Footer/Footer";
// import { ReduxProvider } from "@/app/redux/provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	// metadataBase: new URL(""),//add the link after deploying the website
	// title: "Houses , plots, villas and flats for sale in bangalore",
	title:{
		default:"Houses , plots, villas and flats for sale in bangalore",
		template: '%s | Houses , plots, villas and flats for sale in bangalore'
	},
	description: "- Discover properties for sale in Bangalore - houses, plots, villas, and flats. Find your dream home with our extensive listings today!",
	openGraph:{
		title: "Houses , plots, villas and flats for sale in bangalore",
		description: "- Discover properties for sale in Bangalore - houses, plots, villas, and flats",
		// url: "https://www.bangaloreproperties.com", Add this url after deploying the website,
		type: "website",
		locale:"en_IN",
		siteName:"Elite-Zones",
	}
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={inter.className}>
				<AuthProvider>
					<Navbar />
					{children}
					<Footer />
				</AuthProvider>
			</body>
		</html>
	);
}
