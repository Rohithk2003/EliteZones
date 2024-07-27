"use client";
import { Source_Sans_3 } from "next/font/google";

import React, { useEffect } from "react";
import { FaCloudShowersWater } from "react-icons/fa6";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
	weight: "400",
	subsets: ["latin"],
});

export default function ApartmentAmenities(props: {
	amenities: string[];
	isEditMode: boolean;
}) {
	console.log(props);
	return (
		<div className={`w-full min-h-72 p-4 border shadow-xl bg-white `}>
			<div
				className={`w-full h-16 font-sans flex justify-start ${source.className}`}
			>
				<p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
					Amenities
				</p>
			</div>
			<div
				className={
					"flex flex-row gap-5 flex-wrap lg:justify-start justify-center items-center"
				}
			>
				{props &&
					props.amenities &&
					props.amenities.map((amenity, index) => {
						return (
							<div
								key={index}
								className={
									"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"
								}
							>
								<FaCloudShowersWater size={30} />
								{amenity}
							</div>
						);
					})}
			</div>
		</div>
	);
}
