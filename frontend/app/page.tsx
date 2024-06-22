"use client";
import ApartmentListing from "@/Components/Apartment/ApartmentListing";
import { useAppSelector } from "@/app/redux/store";

export default function Home() {
	// const { username, is_payment_done } = useAppSelector(
	//   (state) => state.authReducer.value.username,
	// );
	return (
		<div>
			<ApartmentListing />
		</div>
	);
}
