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
const Apartment_list = () => {
	const {
		data,
		error,
		isLoading,
	}: {
		data: apartment[];
		error: Error | undefined;
		isLoading: boolean;
	} = useSWR(`${backendUrl}${apartmentApi}${allApartment}`, fetcher);
	const params = new URLSearchParams();

	if (error)
		return (
			<div
				className={
					"flex w-full flex-row gap-3 h-screen justify-center items-center"
				}
			>
				<NoDataFound />
			</div>
		);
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
		<div className="flex flex-col gap-2 justify-center items-center">
			<Path />
			<QueryResultsHeading />
			<QueryFilter />
			<ApartmentListing apartments={data} />
		</div>
	);
};

export default Apartment_list;
