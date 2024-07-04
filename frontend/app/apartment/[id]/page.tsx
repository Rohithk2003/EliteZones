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
		isLoading: boolean;
	} = useSWR(`${backendUrl}${apartmentApi}/${params.id}/`, fetcher, {
		revalidateOnFocus: true,
		refreshInterval: 3000,
	});
	if (isLoading) {
		return (
			<div className="flex flex-col justify-center items-center w-full h-screen ">
				<Spinner />
				Loading
			</div>
		);
	}
	if (error) {
		return <NoDataFound mutate={mutate} />;
	}
	return (
		<div className={"min-h-screen"}>
			<ApartmentDetails details={details} />
			<div className={" h-full flex justify-start flex-col mx-44 items-center"}>
				<div className={`grid grid-cols-2 gap-5 `}>
					<ApartmentNearby />
					<ApartmentFeatures {...data.apartmentfeatures} />
				</div>
				<div
					className={"min-h-screen p-2 py-20 grid grid-cols-3 w-full gap-10"}
				>
					<div
						className={
							"col-span-2 w-full flex flex-col gap-2 justify-start items-start"
						}
					>
						<ApartmentOverview
							bathroom={data.no_of_toilets}
							props={data.apartmentoverview}
						/>

						<ApartmentDescription description={data.description} />
						<ApartmentAmenities amenities={data.amenities} />
					</div>
					<div className={""}>
						<SimilarProperties />
					</div>
				</div>
			</div>
		</div>
	);
}
