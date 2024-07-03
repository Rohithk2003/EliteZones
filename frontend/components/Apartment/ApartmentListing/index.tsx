"use client";
import { Source_Sans_3 } from "next/font/google";

import React, { useState } from "react";
import ApartmentCard from "../ApartmentCard";
import { apartment } from "@/types/types";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});

export default function ApartmentListing({
	apartments,
}: {
	apartments: apartment[];
}) {
	const [page, setPage] = useState(11);
	return (
		<div
			className={`flex flex-col justify-center items-center ${source.className}`}
		>
			<div className="flex flex-row justify-center items-center flex-wrap gap-8 p-8">
				{apartments.map((apartment, index) => {
					return (
						<>
							{index <= page && (
								<ApartmentCard
									key={index}
									{...apartment}
								/>
							)}
						</>
					);
				})}
			</div>
			<div className="w-full p-5 flex justify-center items-center">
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
			</div>
		</div>
	);
}
