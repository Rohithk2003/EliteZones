"use client";
import ApartmentListing from "@/components/Apartment/ApartmentListing";
import Path from "@/components/Query/Path";
import QueryFilter from "@/components/Query/QueryFilter/page";
import QueryResultsHeading from "@/components/Query/QueryResult";
import useSWR from "swr";
import { allApartment, apartmentApi, backendUrl } from "@/constants/urls";
import { fetcher } from "@/constants/modules";
import Spinner from "@/components/Loaders";
import { apartment } from "@/types/types";
import { NoDataFound } from "@/components/component/no-data-found";
import { parseArgs } from "util";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

interface apartmentQueryResults {
	count: number;
	total_pages: number;
	current_page: number;
	apartments_on_current_page: number;
	results: apartment[];
}

const Apartment_list = () => {
	const [filteredData, setFilteredData] = useState<apartment[] | null>(null);
	const searchParams = useSearchParams();
	const [currentPageNumber, setCurrentPageNumber] = useState(1);
	const [totalSeachResults, setTotalSearchResults] = useState(0);
	const pathname = usePathname();
	const { replace } = useRouter();
	const [lastPage, setLastPage] = useState(0);
	const {
		data,
		error,
		isLoading,
		isValidating,
		mutate,
	}: {
		data: apartmentQueryResults;
		error: Error | undefined;
		isLoading: boolean;
		isValidating: boolean;
		mutate: () => void;
	} = useSWR(
		`${backendUrl}${apartmentApi}${allApartment}?page=${currentPageNumber}`,
		fetcher
	);

	const goToNextPage = () => {
		if (currentPageNumber <= lastPage) {
			setCurrentPageNumber(currentPageNumber + 1);
		}
	};
	const handleSearch = () => {
		const params = new URLSearchParams(searchParams);
		params.set("page", currentPageNumber.toString());
		replace(`${pathname}?${params.toString()}`);
	};
	const goToPrevPage = () => {
		if (currentPageNumber > 1) {
			setCurrentPageNumber(currentPageNumber - 1);
		}
	};
	useEffect(() => {
		handleSearch();
	}, [currentPageNumber]);
	useEffect(() => {
		if (data) {
			setLastPage(data.total_pages);
			setTotalSearchResults(data.count);
			if (searchParams.get("search")) {
				let search_query = searchParams.get("search");
				if (search_query) {
					const filtered = data.results.filter(
						(item) =>
							item.name.includes(search_query) ||
							item.location.includes(search_query) ||
							item.nearby?.includes(search_query)
					);
					setFilteredData(filtered);
				}
			} else if (searchParams.get("bed")) {
				let search_query = searchParams.get("bed");
				if (search_query) {
					const filtered = data.results.filter(
						(item) => item.no_of_bedrooms === parseInt(search_query)
					);
					setFilteredData(filtered);
				}
			} else if (searchParams.get("nearby")) {
				let search_query = searchParams.get("nearby");
				if (search_query) {
					const filtered = data.results.filter((item) =>
						item.nearby?.includes(search_query)
					);
					setFilteredData(filtered);
				}
			} else {
				setFilteredData(data.results);
			}
		}
	}, [data, searchParams]);
	if (error)
		return (
			<div
				className={
					"flex w-full flex-row gap-3 h-screen justify-center items-center"
				}
			>
				<NoDataFound mutate={mutate} />
			</div>
		);
	if (!isLoading && isValidating) {
		return (
			<div
				className={
					"flex w-full flex-row gap-3 h-screen justify-center items-center"
				}
			>
				<Spinner />
				Refreshing
			</div>
		);
	}
	if (isLoading)
		return (
			<div
				className={
					"flex w-full flex-row gap-3 h-screen justify-center items-center"
				}
			>
				<Spinner />
				Loading
			</div>
		);
	return (
		<div
			onClick={(e) => {
				let el = document.getElementsByClassName("dropdown")[0];
				if (el.classList.contains("opacity-1")) {
					if (!e.currentTarget.classList.contains("dropdown")) {
						el.classList.remove("opacity-1");
						el.classList.add("opacity-0");
					}
				}
			}}
			className="flex flex-col gap-2 justify-center items-center"
		>
			<Path />
			<QueryResultsHeading location={searchParams.get("search")} />
			<QueryFilter
				no_of_results_page={filteredData?.length}
				total_results={totalSeachResults}
			/>
			{filteredData && <ApartmentListing apartments={filteredData} />}

			<div className="w-full p-5 flex justify-center gap-3 items-center">
				<button
					onClick={goToPrevPage}
					disabled={currentPageNumber === 1}
					className={` border hover:bg-main transition-all duration-300 ${currentPageNumber === 1 ? "bg-main text-white" : "bg-transparent text-black"} ease-in-out hover:text-white border-gray-500 text-sm font-inter rounded-md min-w-20 w-32 h-10 p-3 flex items-center justify-center`}
				>
					Previous Page
				</button>
				<button
					onClick={goToNextPage}
					disabled={currentPageNumber === lastPage}
					className={` border hover:bg-main ${currentPageNumber === lastPage ? "bg-main text-white" : "bg-transparent text-black"} transition-all duration-300 ease-in-out hover:text-white border-gray-500 text-sm font-inter rounded-md min-w-20 w-32 h-10 p-3 flex items-center justify-center`}
				>
					Next Page
				</button>
			</div>
		</div>
	);
};

export default Apartment_list;
