import FilterItem from "@/components/Filter/FilterItem";

export default function QueryFilter({
	no_of_results_page,
	total_results,
}: {
	no_of_results_page: number | undefined;
	total_results: number | undefined;
}) {
	return (
		<>
			{total_results == 0 ||
				(total_results && (
					<div className="w-screen  h-10 px-20  gap-5 grid grid-cols-2">
						<div className="flex flex-row gap-10">
							1 - {no_of_results_page} of {total_results} results
						</div>
						<div className="flex flex-row items-center justify-end">
							Sort
							<FilterItem
								index={0}
								reset={false}
								filter={{
									name: "Type",
									path: "type",
									values: ["Featured", "Trending"],
								}}
							/>
						</div>
					</div>
				))}
		</>
	);
}
