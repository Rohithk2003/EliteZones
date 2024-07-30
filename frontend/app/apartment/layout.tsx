import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AuthProvider from "@/app/context/AuthProvider";
import Navbar from "@/components/Navigation/Navbar";
import Footer from "@/components/Footer/Footer";
import FilterComponent from "@/components/Filter/FilterComponent";
import CheckLoggedIn from "@/lib/handlers";
import { Bounce, toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-multi-carousel/lib/styles.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Apartments",
	description: "List of apartments,villas, flats, plots available in Bangalore",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	CheckLoggedIn().then((r) => {});
	return (
		<>
			{children}{" "}
			<ToastContainer
				theme="light"
				autoClose={3000}
				hideProgressBar={true}
				className={" font-inter"}
				bodyClassName={"font-inter"}
				transition={Bounce}
			/>
		</>
	);
}
