"use client";
import ApartmentDetails from "@/components/Apartment/ApartmentDetails";
import ApartmentNearby from "../../../components/Apartment/ApartmentNearby";
import ApartmentFeatures from "@/components/Apartment/ApartmentFeatures";
import { ApartmentDataFetchType } from "@/types/types";
import ApartmentOverview from "@/components/Apartment/AparmentOverview";
import ApartmentDescription from "@/components/Apartment/ApartmentDescription";
import ApartmentAmenities from "@/components/Apartment/ApartmentAmenities";
import SimilarProperties from "@/components/Apartment/SimilarProperties";
import { apartmentApi, backendUrl } from "@/constants/urls";
import useSWR from "swr";
import { fetcher } from "@/constants/modules";
import Spinner from "@/components/Loaders";
import { NoDataFound } from "@/components/component/no-data-found";

const details = [
	{
		text: "SNN",
		type: "inside",
	},
	{
		text: "3,80,000",
		type: "Deposit",
	},
	{
		text: "1,800",
		type: "Sq.Ft",
	},
	{
		text: "38,000/M",
		type: "Non-negotiable",
	},
];

export default function Apartment({ params }: { params: { id: string } }) {
	const {
		data,
		mutate,
		error,
		isValidating,
		isLoading,
	}: {
		data: ApartmentDataFetchType;
		error: Error | undefined;
		isValidating: boolean;
		mutate: any;
		isLoading: boolean;
	} = useSWR(`${backendUrl}${apartmentApi}/${params.id}/`, fetcher, {});
	if (isLoading) {
		return (
			<div className="flex flex-col justify-center items-center w-full h-screen ">
				<Spinner />
				Loading
			</div>
		);
	}
	if (isValidating) {
		return (
			<div className="flex flex-col justify-center items-center w-full h-screen ">
				<Spinner />
				Refreshing
			</div>
		);
	}
	if (error) {
		return <NoDataFound mutate={mutate} />;
	}
	return (
		<div className={"min-h-screen"}>
			<ApartmentDetails details={details} />
			<div
				className={" h-full flex justify-start flex-col xl:mx-44  items-center"}
			>
				<div
					className={`grid w-full xl:w-auto justify-center  lg:grid-cols-2 grid-cols-1 gap-5 `}
				>
					<ApartmentNearby
						props={{
							image: data.image,
						}}
					/>
					<ApartmentFeatures
						props={data.apartmentfeatures}
						apartment_name={data.name}
						apartment_location={data.location}
					/>
				</div>
				<div
					className={
						"min-h-screen p-2 xl:py-20 grid xl:grid-cols-3 grid-cols-1 w-full gap-10"
					}
				>
					<div
						className={
							"xl:col-span-2 col-span-1 w-full flex flex-col gap-2 justify-start items-start"
						}
					>
						<ApartmentOverview
							bathroom={data.no_of_toilets}
							props={data.apartmentoverview}
						/>

						<ApartmentDescription description={data.description} />
						<ApartmentAmenities amenities={data.amenities} />
					</div>
					<div className={"w-full"}>
						<SimilarProperties />
					</div>
				</div>
			</div>
		</div>
	);
}
