"use client";
import ApartmentListing from "@/Components/Apartment/ApartmentListing";
import Path from "@/Components/Query/Path";
import QueryFilter from "@/Components/Query/QueryFilter/page";
import QueryResultsHeading from "@/Components/Query/QueryResult";
import { useAppSelector } from "@/app/redux/store";

export default function Home() {
	// const { username, is_payment_done } = useAppSelector(
	//   (state) => state.authReducer.value.username,
	// );
	return (
		<div className="flex flex-col gap-2 justify-center items-center">
			<Path />
			<QueryResultsHeading />
			<QueryFilter />
			<ApartmentListing />
		</div>
	);
}
