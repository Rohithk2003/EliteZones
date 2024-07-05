import FilterItem from "@/components/Filter/FilterItem";

const location = "India";
export default function QueryFilter() {
	return (
		<div className="w-full lg:px-14 px-1  h-10  flex lg:justify-between justify-start gap-5 items-center">
			<div className="flex flex-row gap-10">1 - 25 of 1225 results</div>
			<div className="flex flex-row gap-1 items-center justify-center">
				Sort <FilterItem filter="Featured" />
			</div>
		</div>
	);
}
