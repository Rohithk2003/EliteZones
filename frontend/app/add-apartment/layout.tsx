import type { Metadata } from "next";
import { Bounce, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-multi-carousel/lib/styles.css";

export const metadata: Metadata = {
	title: "Add Apartments",
	description: "List of apartments,villas, flats, plots available in Bangalore",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			{children}
			<ToastContainer
				theme="light"
				autoClose={1000}
				hideProgressBar={true}
				className={" font-inter"}
				bodyClassName={"font-inter"}
				transition={Bounce}
			/>
		</>
	);
}
