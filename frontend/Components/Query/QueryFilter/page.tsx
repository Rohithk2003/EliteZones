import FilterItem from "@/Components/Filter/FilterItem";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
const location = "India";
export default function QueryFilter() {
	return (
		<div className="w-full px-14 h-10 flex justify-between items-center">
			<div className="flex flex-row gap-10">1 - 25 of 1225 results</div>
			<div className="flex flex-row gap-5 items-center justify-center">
				Sort <FilterItem filter="Featured" />
			</div>
		</div>
	);
}
