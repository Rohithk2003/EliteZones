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
			className={`flex flex-col h-max w-full md:p-12 p-2 ${apartments && apartments.length == 1 ? " justify-start items-start" : " justify-center items-center"} ${source.className}`}
		>
			<div
				className={`min-h-[50vh] ${apartments && apartments.length == 0 ? "hidden" : "grid"}  xl:grid-cols-3 sm:grid-cols-2 ${apartments && apartments.length == 1 ? " justify-start items-start" : " justify-center items-center"}  w-full  gap-4 xl:gap-8`}
			>
				{apartments &&
					apartments.map((apartment, index) => {
						if (index <= page)
							return (
								<ApartmentCard
									props={apartment}
									key={index}
								/>
							);
					})}
			</div>
			{apartments && apartments.length == 0 && (
				<div className="h-96">
					{searchParams.get("search") ||
					searchParams.get("cost_min") ||
					searchParams.get("cost_max") ? (
						<div
							className={`flex h-96 flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8 ${inter.className}`}
						>
							<div className="mx-auto max-w-md text-center">
								<div className="mx-auto h-12 w-12 text-primary">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round"
										className="h-12 w-12"
									>
										<circle
											cx="11"
											cy="11"
											r="8"
										></circle>
										<path d="m21 21-4.3-4.3"></path>
									</svg>
								</div>
								<h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
									No results found
								</h1>
								<p className="mt-4 text-muted-foreground">
									Sorry, we couldn&apos;t find any results for your search .
									Please try refining your search.
								</p>
							</div>
						</div>
					) : (
						<div className="max-h-[50vh]">
							<div className="w-full  flex justify-center items-center">
								<p className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
									We could not get any apartments.
								</p>
							</div>
						</div>
					)}
				</div>
			)}
		</div>
	);
}
