import ApartmentDetails from "@/components/Apartment/ApartmentDetails";
import ApartmentNearby from "../../../components/Apartment/ApartmentNearby";
import ApartmentFeatures from "@/components/Apartment/ApartmentFeatures";
import { ApartmentDataFetchType } from "@/types/types";
import ApartmentOverview from "@/components/Apartment/AparmentOverview";
import ApartmentDescription from "@/components/Apartment/ApartmentDescription";
import ApartmentAmenities from "@/components/Apartment/ApartmentAmenities";
import SimilarProperties from "@/components/Apartment/SimilarProperties";
import { apartmentApi, backendUrl } from "@/constants/urls";
import api from "@/app/api";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import { NoDataFound } from "@/components/component/no-data-found";
import { NoApartmentWithGivenId } from "@/components/component/no-apartment-with-id";

export default async function Apartment({
	params,
}: {
	params: { id: string };
}) {
	let data: ApartmentDataFetchType | null = null;
	try {
		const res = await api.get(`${apartmentApi}/${params.id}/`);
		data = res.data;
		console.log(data);
	} catch (e) {
		console.log(e);
	}
	const session = await getServerSession(authOptions);
	// if (!session) {
	// 	redirect("/auth/login");
	// }
	if (!data) {
		return <NoApartmentWithGivenId />;
	}
	return (
		<div className={"min-h-screen"}>
			<ApartmentDetails
				details={data}
				isEditMode={false}
				is_admin={session ? session.user.is_admin : false}
				apartment_id={data.id}
			/>
			<div
				className={" h-full flex justify-start flex-col xl:mx-20  items-center"}
			>
				<div
					className={`grid w-full xl:w-auto justify-center xl:mx-44 h-max lg:grid-cols-2 grid-cols-1 gap-5 `}
				>
					<ApartmentNearby props={data} />
					<ApartmentFeatures
						props={data.apartmentfeatures}
						apartment_name={data.name}
						no_of_bedrooms={data.no_of_bedrooms}
						apartment_location={data.location}
						apartment_cost={data.cost}
						apartment_id={data.id.toString()}
<<<<<<< HEAD
						is_admin={session ? session.user.is_admin : false}
=======
						is_admin={session.user.is_admin}
						city={data.city}
>>>>>>> 5b3efe7aa03ebdbcdc4ae6ca6f0c310818a388ed
					/>
				</div>
				<div
					className={
						"min-h-screen  xl:py-20 grid xl:grid-cols-3 grid-cols-1 w-full gap-10"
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
							apartment_id={data.id}
						is_admin={session && session.user ? session.user.is_admin : false}
 								/>

						<ApartmentDescription
							description={data.description}
							apartment_id={data.id}
						is_admin={session && session.user ? session.user.is_admin : false}
 								/>
						<ApartmentAmenities
							amenities={data.amenities}
							apartment_id={data.id}
						is_admin={session && session.user ? session.user.is_admin : false}
 								/>
					</div>
					<div className={"w-full"}>
						<SimilarProperties city={data.city} />
					</div>
				</div>
			</div>
		</div>
	);
}

// "use client";//with edit button
// import ApartmentDetails from "@/components/Apartment/ApartmentDetails";
// import ApartmentNearby from "../../../components/Apartment/ApartmentNearby";
// import ApartmentFeatures from "@/components/Apartment/ApartmentFeatures";
// import { ApartmentDataFetchType } from "@/types/types";
// import ApartmentOverview from "@/components/Apartment/AparmentOverview";
// import ApartmentDescription from "@/components/Apartment/ApartmentDescription";
// import ApartmentAmenities from "@/components/Apartment/ApartmentAmenities";
// import SimilarProperties from "@/components/Apartment/SimilarProperties";
// import { apartmentApi, backendUrl } from "@/constants/urls";
// import useSWR from "swr";
// import { fetcher } from "@/constants/modules";
// import Spinner from "@/components/Loaders";
// import { NoDataFound } from "@/components/component/no-data-found";
// import CheckLoggedIn from "@/lib/handlers";
// import { useState } from "react";

// export default function Apartment({ params }: { params: { id: string } }) {
// 	const [isEditMode, setIsEditMode] = useState(false);
// 	function handleEditClick(): void {
// 		throw new Error("Function not implemented.");
// 	}
// 	const {
// 		data,
// 		mutate,
// 		error,
// 		isValidating,
// 		isLoading,
// 	}: {
// 		data: ApartmentDataFetchType;
// 		error: Error | undefined;
// 		isValidating: boolean;
// 		mutate: any;
// 		isLoading: boolean;
// 	} = useSWR(`${backendUrl}${apartmentApi}/${params.id}/`, fetcher, {
// 		revalidateOnFocus: false,
// 		revalidateOnReconnect: true,
// 	});
// 	if (isLoading) {
// 		return (
// 			<div className="flex flex-col justify-center items-center w-full h-screen ">
// 				<Spinner />
// 				Loading
// 			</div>
// 		);
// 	}
// 	if (isValidating) {
// 		return (
// 			<div className="flex flex-col justify-center items-center w-full h-screen ">
// 				<Spinner />
// 				Refreshing
// 			</div>
// 		);
// 	}
// 	if (error) {
// 		return <NoDataFound mutate={mutate} />;
// 	}

// 	return (
// 		<div className={"min-h-screen"}>
// 			<button
// 				onClick={handleEditClick}
// 				className="absolute top-15 right-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 focus:outline-none"
// 			>
// 				{isEditMode ? "Save" : "Edit"}
// 			</button>
// 			<ApartmentDetails
// 				details={data}
// 				isEditMode={isEditMode}
// 			/>
// 			<div
// 				className={" h-full flex justify-start flex-col xl:mx-44  items-center"}
// 			>
// 				<div
// 					className={`grid w-full xl:w-auto justify-center  lg:grid-cols-2 grid-cols-1 gap-5 `}
// 				>
// 					<ApartmentNearby
// 						props={data}
// 						isEditMode={isEditMode}
// 					/>
// 					<ApartmentFeatures
// 						props={data.apartmentfeatures}
// 						apartment_name={data.name}
// 						apartment_location={data.location}
// 						apartment_cost={data.cost}
// 						apartment_id={data.id.toString()}
// 						isEditMode={isEditMode}
// 					/>
// 				</div>
// 				<div
// 					className={
// 						"min-h-screen p-2 xl:py-20 grid xl:grid-cols-3 grid-cols-1 w-full gap-10"
// 					}
// 				>
// 					<div
// 						className={
// 							"xl:col-span-2 col-span-1 w-full flex flex-col gap-2 justify-start items-start"
// 						}
// 					>
// 						<ApartmentOverview
// 							bathroom={data.no_of_toilets}
// 							props={data.apartmentoverview}
// 							isEditMode={isEditMode}
// 						/>

// 						<ApartmentDescription
// 							description={data.description}
// 							isEditMode={isEditMode}
// 						/>
// 						<ApartmentAmenities
// 							amenities={data.amenities}
// 							isEditMode={isEditMode}
// 						/>
// 					</div>
// 					<div className={"w-full"}>
// 						<SimilarProperties />
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

// "use client";//chatgpt prompt
// import ApartmentDetails from "@/components/Apartment/ApartmentDetails";
// import ApartmentNearby from "../../../components/Apartment/ApartmentNearby";
// import ApartmentFeatures from "@/components/Apartment/ApartmentFeatures";
// import { ApartmentDataFetchType } from "@/types/types";
// import ApartmentOverview from "@/components/Apartment/AparmentOverview";
// import ApartmentDescription from "@/components/Apartment/ApartmentDescription";
// import ApartmentAmenities from "@/components/Apartment/ApartmentAmenities";
// import SimilarProperties from "@/components/Apartment/SimilarProperties";
// import { apartmentApi, backendUrl } from "@/constants/urls";
// import useSWR from "swr";
// import { fetcher } from "@/constants/modules";
// import Spinner from "@/components/Loaders";
// import { NoDataFound } from "@/components/component/no-data-found";
// import CheckLoggedIn from "@/lib/handlers";

// export default function Apartment({ params }: { params: { id: string } }) {
// 	CheckLoggedIn();
// 	const {
// 		data,
// 		mutate,
// 		error,
// 		isValidating,
// 		isLoading,
// 	}: {
// 		data: ApartmentDataFetchType;
// 		error: Error | undefined;
// 		isValidating: boolean;
// 		mutate: any;
// 		isLoading: boolean;
// 	} = useSWR(${backendUrl}${apartmentApi}/${params.id}/, fetcher, {
// 		revalidateOnFocus: false,
// 		revalidateOnReconnect: true,
// 	});
// 	if (isLoading) {
// 		return (
// 			<div className="flex flex-col justify-center items-center w-full h-screen ">
// 				<Spinner />
// 				Loading
// 			</div>
// 		);
// 	}
// 	if (isValidating) {
// 		return (
// 			<div className="flex flex-col justify-center items-center w-full h-screen ">
// 				<Spinner />
// 				Refreshing
// 			</div>
// 		);
// 	}
// 	if (error) {
// 		return <NoDataFound mutate={mutate} />;
// 	}
// 	return (
// 		<div className={"min-h-screen"}>
// 			<ApartmentDetails {...data} />
// 			<div
// 				className={" h-full flex justify-start flex-col xl:mx-44  items-center"}
// 			>
// 				<div
// 					className={grid w-full xl:w-auto justify-center  lg:grid-cols-2 grid-cols-1 gap-5 }
// 				>
// 					<ApartmentNearby {...data} />
// 					<ApartmentFeatures
// 						props={data.apartmentfeatures}
// 						apartment_name={data.name}
// 						apartment_location={data.location}
// 						apartment_cost={data.cost}
// 						apartment_id={data.id.toString()}
// 					/>
// 				</div>
// 				<div
// 					className={
// 						"min-h-screen p-2 xl:py-20 grid xl:grid-cols-3 grid-cols-1 w-full gap-10"
// 					}
// 				>
// 					<div
// 						className={
// 							"xl:col-span-2 col-span-1 w-full flex flex-col gap-2 justify-start items-start"
// 						}
// 					>
// 						<ApartmentOverview
// 							bathroom={data.no_of_toilets}
// 							props={data.apartmentoverview}
// 						/>

// 						<ApartmentDescription description={data.description} />
// 						<ApartmentAmenities amenities={data.amenities} />
// 					</div>
// 					<div className={"w-full"}>
// 						<SimilarProperties />
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }
