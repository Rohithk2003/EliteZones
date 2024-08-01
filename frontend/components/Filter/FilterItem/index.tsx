import React, { useState, useEffect } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formatIndianNumber } from "@/lib/helpers";

export default function FilterItem({
	filter,
	index,
	reset,
}: {
	filter: {
		name: string;
		path: string;
		values: string[];
	};
	index: number;
	reset: boolean;
}) {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const [value, setValue] = useState(filter.name);
	const { replace } = useRouter();

	const handleSearch = (filter: string, value: string) => {
		const params = new URLSearchParams(searchParams);
		const data =
			filter === "cost_min" || filter === "cost_max"
				? value.replaceAll(",", "")
				: value;
		if (!params.get(filter.toLocaleLowerCase())) {
			params.set(filter.toLocaleLowerCase(), data);
		} else {
			params.delete(filter.toLocaleLowerCase());
			params.set(filter.toLocaleLowerCase(), data);
		}
		replace(`${pathname}?${params.toString()}`);
	};

	const [showDropDown, setShowDropDown] = useState(false);

	useEffect(() => {
		setValue(filter.name);
	}, [reset]);

	return (
		<div className="relative">
			<div
				onClick={() => {
					if (showDropDown) {
						const el = document.querySelector(`[data-index='${index}']`);
						if (el?.classList.contains("hidden")) {
							el.classList.remove("hidden");
							el.classList.add("absolute");
							el.classList.add("opened");
						} else {
							el?.classList.remove("absolute");
							el?.classList.remove("opened");
							el?.classList.add("hidden");
						}
					} else {
						setShowDropDown(!showDropDown);
					}
					const dropdownElement = document.getElementsByClassName("opened");
					if (dropdownElement.length > 0) {
						Array.from(dropdownElement).forEach((item) => {
							if (item.getAttribute("data-index") != index.toString()) {
								if (!item.classList.contains("opened")) {
									item.classList.remove("absolute");
									item.classList.remove("opened");
									item.classList.add("hidden");
								} else {
									item.classList.add("absolute");
									item.classList.add("opened");
									item.classList.remove("hidden");
								}
							}
						});
					}
				}}
				className={`${
					filter.name !== "Featured" ? "md:flex hidden" : "flex"
				} font-inter w-max test gap-2 h-10 border hover:bg-main hover:text-white border-gray-400 rounded-full p-4 text-center items-center justify-center`}
			>
				{(filter.path === "cost_max" || filter.path === "cost_min") &&
				value !== filter.name
					? "₹"
					: ""}
				{value === filter.name
					? searchParams.get(filter.path)
						? filter.path === "cost_min" || filter.path === "cost_max"
							? `₹${formatIndianNumber(parseInt(searchParams.get(filter.path) as string))}`
							: searchParams.get(filter.path)
						: filter.name
					: value}
				<MdOutlineKeyboardArrowDown />
			</div>
			<div
				data-index={index}
				className={`z-[4000] top-10 drop shadow-xl border bg-white rounded-xl max-w-44 h-max flex flex-col p-3 ${
					showDropDown ? "absolute  opened" : "hidden"
				}`}
			>
				{filter.values.map((filterData, idx) => (
					<div
						onClick={() => {
							setValue(filterData);
							setShowDropDown(!showDropDown);
							handleSearch(filter.path, filterData);
						}}
						className={"p-2 hover:bg-slate-200 rounded-xl"}
						key={idx}
					>
						{filter.path === "cost_max" || filter.path === "cost_min"
							? "₹"
							: ""}
						{filterData}
					</div>
				))}
			</div>
		</div>
	);
}
