import React from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function FilterItem({ filter }: { filter: string }) {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();
	const handleSearch = useDebouncedCallback(() => {
		const params = new URLSearchParams(searchParams);
		if (!params.get(filter.toLocaleLowerCase())) {
			params.set(filter.toLocaleLowerCase(), "10000");
		} else {
			params.delete(filter.toLocaleLowerCase());
			params.set(filter.toLocaleLowerCase(), "103000");
		}
		replace(`${pathname}?${params.toString()}`);
	}, 200);
	return (
		<div
			onClick={(e) => {
				handleSearch();
			}}
			className={` ${filter !== "Featured" ? "md:flex hidden" : "flex"} font-inter max-w-44 test gap-2 h-10 border hover:bg-black hover:text-white border-gray-400 rounded-full p-4 text-center items-center  justify-center`}
		>
			{filter}
			<MdOutlineKeyboardArrowDown />
		</div>
	);
}
