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
					<div className="w-full lg:px-14 px-1  h-10  flex lg:justify-between justify-start gap-5 items-center">
						<div className="flex flex-row gap-10">
							1 - {no_of_results_page} of {total_results} results
						</div>
						<div className="flex flex-row gap-1 items-center justify-center">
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
