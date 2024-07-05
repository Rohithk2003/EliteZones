"use client";
import { Source_Sans_3 } from "next/font/google";
import { Inter } from "next/font/google";
import React, { useState } from "react";
import ApartmentCard from "../ApartmentCard";
import { apartment } from "@/types/types";
import { NoDataFound } from "@/components/component/no-data-found";
import { useSearchParams } from "next/navigation";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
const inter = Inter({
	weight: "500",
	subsets: ["latin"],
});
export default function ApartmentListing({
	apartments,
}: {
	apartments: apartment[];
}) {
	const [page, setPage] = useState(11);
	const searchParams = useSearchParams();
	return (
		<div
			className={`flex flex-col justify-center items-center ${source.className}`}
		>
			<div className="flex flex-row justify-center items-center flex-wrap gap-8 p-8">
				{apartments.map((apartment, index) => {
					return (
						<div key={index}>
							{index <= page && <ApartmentCard props={apartment} />}
						</div>
					);
				})}
			</div>
			{apartments && apartments.length == 0 && (
				<div
					className={`${inter.className} flex flex-col items-center justify-center h-[50vh] `}
				>
					<div className="text-center">
						<h2 className="text-2xl font-bold text-gray-700 mb-4">
							No Results Found
						</h2>
						<p className="text-gray-600">
							We couldn't find any results for "{searchParams.get("search")}".
						</p>
					</div>
				</div>
			)}
			<div className="w-full p-5 flex justify-center items-center">
				{apartments && apartments.length > 0 && (
					<button
						onClick={() => {
							setPage(20);
						}}
						className={
							"text-black border hover:bg-black transition-all duration-300 ease-in-out hover:text-white border-gray-500 text-sm font-inter rounded-md  min-w-20 h-10 p-3 flex items-center justify-center"
						}
					>
						View More
					</button>
				)}
			</div>
		</div>
	);
}
