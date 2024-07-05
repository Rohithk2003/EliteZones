import React from "react";
import ApartmentCard from "@/components/Apartment/ApartmentCard";
import { Source_Sans_3 } from "next/font/google";
import { apartment } from "@/types/types";
import useSWR from "swr";
import { allApartment, apartmentApi, backendUrl } from "@/constants/urls";
import { fetcher } from "@/constants/modules";
import Spinner from "@/components/Loaders";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
	weight: "400",
	subsets: ["latin"],
});

export default function SimilarProperties() {
	let {
		data,
		error,
		isLoading,
		isValidating,
		mutate,
	}: {
		data: apartment[];
		error: Error | undefined;
		isLoading: boolean;
		isValidating: boolean;
		mutate: () => void;
	} = useSWR(`${backendUrl}${apartmentApi}${allApartment}`, fetcher);
	return (
		<div className={`w-full min-h-72 p-4 border shadow-xl bg-white `}>
			<div
				className={`w-full h-16 font-sans flex justify-start ${source.className}`}
			>
				<p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
					Similar Properties
				</p>
			</div>
			<div>
				{isLoading && (
					<div className="w-full flex-col h-full flex justify-center items-center ">
						<Spinner />
						Loading
					</div>
				)}
			</div>
			<div
				className={`flex flex-col w-full justify-center items-center gap-2 ${source.className}`}
			>
				{data &&
					data.map((apartment, index) => {
						return <>{index <= 1 && <ApartmentCard props={apartment} />}</>;
					})}
			</div>
			<div className={"w-full h-16 mt-5 flex justify-center items-center"}>
				<div
					className={
						"w-full bg-main min-h-10 p-2  text-white flex justify-center items-center"
					}
				>
					More 3 BHK Properties for rent in Sahakar Nagar
				</div>
			</div>
		</div>
	);
}
