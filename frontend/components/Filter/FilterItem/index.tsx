import React from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

export default function FilterItem({ filter }: { filter: string }) {
	return (
		<div className="max-w-44 test gap-2 h-10 border hover:bg-black hover:text-white border-gray-400 rounded-full p-4 text-center items-center flex justify-center">
			{filter}
			<MdOutlineKeyboardArrowDown />
		</div>
	);
}
