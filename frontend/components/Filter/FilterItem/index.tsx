import React from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function FilterItem({
	filter,
}: {
	filter: {
		name: string;
		path: string;
		values: string[];
	};
}) {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const [value, setValue] = useState(filter.name);
	const { replace } = useRouter();
	const handleSearch = (filter: string, value: string) => {
		const params = new URLSearchParams(searchParams);
		if (!params.get(filter.toLocaleLowerCase())) {
			params.set(filter.toLocaleLowerCase(), value);
		} else {
			params.delete(filter.toLocaleLowerCase());
			params.set(filter.toLocaleLowerCase(), value);
		}
		replace(`${pathname}?${params.toString()}`);
	};
	const [showDropDown, setShowDropDown] = useState(false);
	return (
		<div className="relative">
			<div
				onClick={(e) => {
					setShowDropDown(!showDropDown);
				}}
				className={` ${filter.name !== "Featured" ? "md:flex hidden" : "flex"} font-inter max-w-44 test gap-2 h-10 border hover:bg-main hover:text-white border-gray-400 rounded-full p-4 text-center items-center  justify-center`}
			>
				{value}
				<MdOutlineKeyboardArrowDown />
			</div>
			<div
				className={`z-[4000] top-10 shadow-xl border  bg-white rounded-xl w-44 mh-max flex flex-col p-3 ${showDropDown ? "absolute" : "hidden"} `}
			>
				{filter.values.map((filterData, index) => {
					return (
						<div
							onClick={(e) => {
								setValue(filterData);
								setShowDropDown(!showDropDown);
								handleSearch(filter.path, filterData);
							}}
							className={"p-2 hover:bg-slate-200 rounded-xl"}
							key={index}
						>
							{filterData}
						</div>
					);
				})}
			</div>
		</div>
	);
}
