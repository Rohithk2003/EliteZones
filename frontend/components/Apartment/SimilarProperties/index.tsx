"use client";

import React from "react";
import ApartmentCard from "@/components/Apartment/ApartmentCard";
import { Source_Sans_3 } from "next/font/google";
import { apartment, ApartmentDataFetchType } from "@/types/types";
import useSWR from "swr";
import { allApartment, apartmentApi, backendUrl } from "@/constants/urls";
import { fetcher } from "@/constants/modules";
import Spinner from "@/components/Loaders";
import Link from "next/link";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
	weight: "400",
	subsets: ["latin"],
});
interface apartmentQueryResults {
	count: number;
	total_pages: number;
	current_page: number;
	apartments_on_current_page: number;
	results: apartment[];
}
export default function SimilarProperties({ city }: { city: string }) {
	let {
		data,
		error,
		isLoading,
		isValidating,
		mutate,
	}: {
		data: apartmentQueryResults;
		error: Error | undefined;
		isLoading: boolean;
		isValidating: boolean;
		mutate: () => void;
	} = useSWR(
		`${backendUrl}${apartmentApi}${allApartment}?city=${city}`,
		fetcher
	);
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
					data.results.map((apartment, index) => {
						return (
							<div key={index}>
								{index <= 1 && <ApartmentCard props={apartment} />}
							</div>
						);
					})}
			</div>
			<div className={"w-full h-16 mt-5 flex justify-center items-center"}>
				<Link
					href={"/apartment?city=" + city}
					className={
						"w-full bg-main min-h-10 p-2 hover:scale-105 transition-all ease-in-out duration-200 text-white flex justify-center items-center"
					}
				>
					More 3 BHK Properties for rent in {city}
				</Link>
			</div>
		</div>
	);
}
