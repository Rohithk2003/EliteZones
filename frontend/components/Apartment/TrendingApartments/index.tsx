"use client";
import ApartmentListing from "@/components/Apartment/ApartmentListing";
import Path from "@/components/Query/Path";
import QueryFilter from "@/components/Query/QueryFilter/page";
import QueryResultsHeading from "@/components/Query/QueryResult";
import useSWR from "swr";
import { apartmentApi, backendUrl, trendingApartment } from "@/constants/urls";
import { fetcher } from "@/constants/modules";
import Spinner from "@/components/Loaders";
import { apartment } from "@/types/types";
import { NoDataFound } from "@/components/component/no-data-found";
import { parseArgs } from "util";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ApartmentCard from "../ApartmentCard";
const TrendingApartments = () => {
	let {
		data,
		error,
		isLoading,
		isValidating,
		mutate,
	}: {
		data: apartment[];
		error: Error | undefined;
		isLoading: boolean;
		isValidating: boolean;
		mutate: () => void;
	} = useSWR(`${backendUrl}${apartmentApi}${trendingApartment}`, fetcher);
	const [filteredData, setFilteredData] = useState<apartment[] | null>(null);
	const params = new URLSearchParams();
	const searchParams = useSearchParams();
	useEffect(() => {
		if (data) {
			if (searchParams.get("search")) {
				let search_query = searchParams.get("search");
				if (search_query) {
					const filtered = data.filter(
						(item) =>
							item.name.includes(search_query) ||
							item.location.includes(search_query)
					);
					setFilteredData(filtered);
				}
			} else {
				setFilteredData(data);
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
				let element = e.target as HTMLElement;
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
			<p className="lg:mx-48  w-full lg:text-start text-center font-bold text-3xl">
				Trending Apartments
			</p>
			<div className="flex flex-row gap-10 flex-wrap p-5 pb-20 justify-center items-center">
				{filteredData &&
					filteredData.map((data, index) => {
						return (
							<ApartmentCard
								key={index}
								props={data}
							/>
						);
					})}
			</div>
		</div>
	);
};

export default TrendingApartments;
