import React from "react";
import FilterItem from "../FilterItem";
import { CiSearch } from "react-icons/ci";

const filterProps = [
	"Buy",
	"Bangalore",
	"Property type",
	"Price",
	"Bed",
	"Filters",
];

export default function FilterComponent() {
	return (
		<div className="w-full flex flex-row gap-4 items-center justify-center">
			{filterProps.map((filterVal, index) => {
				return (
					<>
						<FilterItem
							key={index}
							filter={filterVal}
						/>
						{index == 2 && (
							<div className="relative">
								<input
									className="border pl-10 border-gray-400 z-9 placeholder:text-gray-300 p-2 rounded-md w-96"
									placeholder="Country, State, City, Postal code"
								/>
								<CiSearch
									className="absolute z-10 top-3 left-2"
									size={20}
								/>
							</div>
						)}
					</>
				);
			})}
		</div>
	);
}
