"use client";
import FilterItem from "../FilterItem";
import { CiMap, CiSearch } from "react-icons/ci";
import { LuSettings2 } from "react-icons/lu";
import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const filterProps = [
	"Buy",
	"Bangalore",
	"Property type",
	"Price",
	"Bed",
	"Filters",
];

export default function FilterComponent() {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();
	const handleSearch = useDebouncedCallback((term: string) => {
		const params = new URLSearchParams(searchParams);
		if (term) {
			params.set("search", term);
		} else {
			params.delete("search");
		}
		replace(`${pathname}?${params.toString()}`);
	}, 200);
	return (
		<div className="w-full flex flex-wrap border-t  p-5 pb-0 flex-row gap-4 items-center justify-center">
			{filterProps.map((filterVal, index) => {
				return (
					<div
						key={index}
						className="flex flex-row gap-4"
					>
						<FilterItem filter={filterVal} />
						{index == 2 && (
							<div className="relative">
								<input
									onChange={(e) => {
										handleSearch(e.target.value);
									}}
									defaultValue={searchParams.get("search")?.toString()}
									className="border pl-10 border-gray-400 z-9 placeholder:text-gray-300 p-2 rounded-md w-96"
									placeholder="Country, State, City, Postal code"
								/>
								<CiSearch
									className="absolute z-10 top-3 left-2"
									size={20}
								/>
							</div>
						)}
					</div>
				);
			})}
			<div className="max-w-44 test gap-2 h-10 border hover:bg-black hover:text-white border-gray-400 rounded-full p-4 text-center items-center flex justify-center">
				<LuSettings2 />
				Filters
			</div>
			<div className="max-w-44 test gap-2 h-10  hover:bg-black hover:text-white border-gray-400 rounded-full p-4 text-center items-center flex justify-center">
				<CiMap />
				Map
			</div>
		</div>
	);
}
