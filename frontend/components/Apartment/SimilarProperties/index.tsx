import React from "react";
import ApartmentCard from "@/components/Apartment/ApartmentCard";
import { Source_Sans_3 } from "next/font/google";
import { apartment } from "@/types/types";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
	weight: "400",
	subsets: ["latin"],
});

const apartments: apartment[] = [
	{
		name: "Green Meadows",
		cost: "45000",
		no_of_bedrooms: 2,
		location: "Koramangala, Bangalore",
		no_of_toilets: 2,
		square_feet: 1200,
		description: "",
		sold_to: null,
	},

	{
		name: "Blue Horizon",
		cost: "55000",
		no_of_bedrooms: 3,
		location: "Indiranagar, Bangalore",
		no_of_toilets: 3,
		square_feet: 1500,
		description: "",
		sold_to: null,
	},

	{
		name: "Sunset Residences",
		cost: "35000",
		no_of_bedrooms: 1,
		location: "Whitefield, Bangalore",
		no_of_toilets: 1,
		square_feet: 900,
		description: "",
		sold_to: null,
	},

	{
		name: "Orchid Apartments",
		cost: "48000",
		no_of_bedrooms: 2,
		location: "HSR Layout, Bangalore",
		no_of_toilets: 2,
		square_feet: 1300,
		description: "",
		sold_to: null,
	},

	{
		name: "Lakeview Towers",
		cost: "60000",
		no_of_bedrooms: 3,
		location: "Bellandur, Bangalore",
		no_of_toilets: 3,
		square_feet: 1600,
		description: "",
		sold_to: null,
	},

	{
		name: "Sunrise Heights",
		cost: "37000",
		no_of_bedrooms: 2,
		location: "BTM Layout, Bangalore",
		no_of_toilets: 2,
		square_feet: 1100,
		description: "",
		sold_to: null,
	},

	{
		name: "Maple Woods",
		cost: "42000",
		no_of_bedrooms: 2,
		location: "Marathahalli, Bangalore",
		no_of_toilets: 2,
		square_feet: 1250,
		description: "",
		sold_to: null,
	},

	{
		name: "Silver Sands",
		cost: "58000",
		no_of_bedrooms: 3,
		location: "Sarjapur Road, Bangalore",
		no_of_toilets: 3,
		square_feet: 1550,
		description: "",
		sold_to: null,
	},

	{
		name: "Emerald Heights",
		cost: "52000",
		no_of_bedrooms: 2,
		location: "JP Nagar, Bangalore",
		no_of_toilets: 2,
		square_feet: 1350,
		description: "",
		sold_to: null,
	},

	{
		name: "Golden Vista",
		cost: "39000",
		no_of_bedrooms: 2,
		location: "Jayanagar, Bangalore",
		no_of_toilets: 2,
		square_feet: 1150,
		description: "",
		sold_to: null,
	},

	{
		name: "Pearl Residency",
		cost: "56000",
		no_of_bedrooms: 3,
		location: "Hebbal, Bangalore",
		no_of_toilets: 3,
		square_feet: 1480,
		description: "",
		sold_to: null,
	},

	{
		name: "Crystal Gardens",
		cost: "47000",
		no_of_bedrooms: 2,
		location: "Electronic City, Bangalore",
		no_of_toilets: 2,
		square_feet: 1280,
		description: "",
		sold_to: null,
	},

	{
		name: "Ruby Towers",
		cost: "45000",
		no_of_bedrooms: 2,
		location: "Yeshwanthpur, Bangalore",
		no_of_toilets: 2,
		square_feet: 1220,
		description: "",
		sold_to: null,
	},

	{
		name: "Opal Residency",
		cost: "51000",
		no_of_bedrooms: 3,
		location: "Richmond Town, Bangalore",
		no_of_toilets: 3,
		square_feet: 1400,
		description: "",
		sold_to: null,
	},

	{
		name: "Amber Court",
		cost: "48000",
		no_of_bedrooms: 2,
		location: "Malleswaram, Bangalore",
		no_of_toilets: 2,
		square_feet: 1270,
		description: "",
		sold_to: null,
	},

	{
		name: "Ivory Towers",
		cost: "53000",
		no_of_bedrooms: 3,
		location: "Kalyan Nagar, Bangalore",
		no_of_toilets: 3,
		square_feet: 1520,
		description: "",
		sold_to: null,
	},

	{
		name: "Sapphire Heights",
		cost: "61000",
		no_of_bedrooms: 3,
		location: "Ulsoor, Bangalore",
		no_of_toilets: 3,
		square_feet: 1650,
		description: "",
		sold_to: null,
	},

	{
		name: "Coral Apartments",
		cost: "44000",
		no_of_bedrooms: 2,
		location: "Hennur, Bangalore",
		no_of_toilets: 2,
		square_feet: 1240,
		description: "",
		sold_to: null,
	},

	{
		name: "Diamond Residency",
		cost: "57000",
		no_of_bedrooms: 3,
		location: "Banashankari, Bangalore",
		no_of_toilets: 3,
		square_feet: 1500,
		description: "",
		sold_to: null,
	},

	{
		name: "Turquoise Terrace",
		cost: "62000",
		no_of_bedrooms: 4,
		location: "RMV Extension, Bangalore",
		no_of_toilets: 4,
		square_feet: 1750,
		description: "",
		sold_to: null,
	},

	{
		name: "Diamond Residency",
		cost: "57000",
		no_of_bedrooms: 3,
		location: "Banashankari, Bangalore",
		no_of_toilets: 3,
		square_feet: 1500,
		description: "",
		sold_to: null,
	},
];

export default function SimilarProperties() {
	return (
		<div className={`w-[100%] min-h-72 p-4 border shadow-xl bg-white `}>
			<div
				className={`w-full h-16 font-sans flex justify-start ${source.className}`}
			>
				<p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
					Similar Properties
				</p>
			</div>
			<div
				className={`flex flex-col w-full justify-center items-center gap-2 ${source.className}`}
			>
				{apartments.map((apartment, index) => {
					return (
						<>
							{index <= 1 && (
								<ApartmentCard
									key={index}
									{...apartment}
								/>
							)}
						</>
					);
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
