"use client";

import React, { FC, useState } from "react";
import Image from "next/image";
import downIcon from "@/public/Icons/Image.svg";
import { apartmentFeaturesType } from "@/types/types";
import { Source_Sans_3 } from "next/font/google";
import { CiLocationOn } from "react-icons/ci";
import { IoIosPricetag } from "react-icons/io";
import api from "@/app/api";
import OverlayLoading from "@/components/OverlayLoading";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import { MdEdit } from "react-icons/md";
import { convertDateToRequiredFormat } from "@/lib/helpers";
import { FaCity } from "react-icons/fa6";
import PopupModel from "@/components/Model";
import ContactPopupModel from "@/components/ContactModel";
import { redirect } from "next/navigation";
import UpdateContactPopupModel from "@/components/UpdateDetailsModel";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});

interface ApartmentFeaturesProps {
	props: apartmentFeaturesType;
	apartment_id: string;
	apartment_name: string;
	apartment_location: string;
	apartment_cost: string;
	is_admin: boolean;
	no_of_bedrooms: number;
	city: string;
	apartment_contact_no: string | null;
	apartment_email: string | null;
	credits: number;
}

const featuresData: apartmentFeaturesType = {
	age_of_building: "",
	parking: "",
	possession: "",
	preferred_tenant: "",
	property_type: "",
	balcony: 0,
	id: 0,
	no_of_bedrooms: 0,
	posted_on: null,
};

const ApartmentFeatures: FC<ApartmentFeaturesProps> = ({
	props,
	apartment_id,
	apartment_name,
	apartment_location,
	apartment_contact_no,
	apartment_email,
	apartment_cost,
	is_admin,
	no_of_bedrooms,
	city,
	credits,
}) => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [name, setName] = useState(apartment_name);
	const [location, setLocation] = useState(apartment_location);
	const [cost, setCost] = useState(apartment_cost);
	const [bedroom, setBedroom] = useState(no_of_bedrooms);
	const [cityEdit, setCityEdit] = useState(city);
	const [features, setFeatures] = useState(props ? props : featuresData);
	const [startLoading, setStartLoading] = useState(false);
	const [apartmentPhoneNumber, setApartmentPhoneNumber] = useState(
		apartment_contact_no ? apartment_contact_no : "+91 8138924593"
	);
	const [apartmentEmail, setApartmentEmail] = useState(
		apartment_email ? apartment_email : "abc@gmail.com"
	);
	const [defaultBedrooms, setDefaultBedrooms] = useState(1);
	const [defaultPossession, setDefaultPossession] = useState("immediately");
	const [defaultAgeOfBuilding, setDefaultAgeOfBuilding] = useState(5);
	const [defaultParking, setDefaultParking] = useState("Bike and Car");
	const [defaultPreferredTenant, setDefaultPreferredTenant] =
		useState("family");
	const [defaultPostedOn, setDefaultPostedOn] = useState("July 31, 2024");
	const [defaultBalcony, setDefaultBalcony] = useState(1);
	const [defaultPropertyType, setDefaultPropertyType] = useState("apartment");
	const [showApartmentModel, setShowApartmentModel] = useState(false);
	const [title, setTitle] = useState("");
	const [phone, setPhone] = useState("");
	const [contactEmail, setContactEmail] = useState("");
	const handleFeatureChange = (
		key: keyof apartmentFeaturesType,
		value: any
	) => {
		setFeatures((prev) => ({
			...prev,
			[key]: value,
		}));
	};
	const [showDeleteDiv, setShowDeleteDiv] = useState(false);

	const handleSave = async () => {
		setStartLoading(true);
		const formdata = new FormData();

		if (features.age_of_building)
			formdata.append("age_of_building", features.age_of_building);
		if (features.no_of_bedrooms)
			formdata.append("no_of_bedrooms", features.no_of_bedrooms.toString());
		if (features.parking) formdata.append("parking", features.parking);
		if (features.possession) formdata.append("possession", features.possession);
		if (features.preferred_tenant)
			formdata.append("preferred_tenant", features.preferred_tenant);
		if (features.property_type)
			formdata.append("property_type", features.property_type);
		if (features.balcony)
			formdata.append("balcony", features.balcony.toString());
		let res;
		try {
			if (!props) {
				formdata.append("apartment_id", apartment_id);
				res = await api.post(`/apartment/add/features/`, formdata);
			} else {
				res = await api.patch(
					`/apartment/update/features/${props.id.toString()}/`,
					formdata
				);
			}
		} catch (e: any) {
			const error: AxiosError = e;
			let message = "";
			if (error.response?.data) {
				const errormessage: any = error.response?.data;
				if (!errormessage) {
					message = "Please fill in all fields";
					return;
				}
				Object.keys(errormessage).map((key: string, index) => {
					if (index == 0)
						message += `${key.replaceAll("_", " ").split(" ").join(" ")}: ${errormessage[key]}\n`;
				});
			} else {
				message = "Please fill in all fields";
			}
			toast.error(message);
			setStartLoading(false);
			return;
		}

		formdata.forEach((value, key) => {
			formdata.delete(key);
		});

		if (name) formdata.append("name", name);
		if (location) formdata.append("location", location);
		if (cost) formdata.append("cost", cost);
		if (bedroom) formdata.append("no_of_bedrooms", bedroom.toString());
		if (cityEdit) formdata.append("city", cityEdit);
		try {
			const res1 = await api.patch(
				`/apartment/update/${apartment_id}/`,
				formdata
			);
			setIsEditMode(false);
			setStartLoading(false);
			toast.success(
				"Features have been updated. Please refresh the page to view the updated results."
			);
		} catch (e: any) {
			toast.error("Failed to save changes");
			setStartLoading(false);
		}
	};
	const [showEditContactDetails, setShowEditContactDetails] = useState(false);

	return (
		<>
			{startLoading && <OverlayLoading />}
			<ContactPopupModel
				showModel={showApartmentModel}
				setShowModel={setShowApartmentModel}
				confirmAction={() => {}}
				cancelAction={() => {}}
				title={title}
				contact={apartmentPhoneNumber}
				contactEmail={apartmentEmail}
				credits={credits}
			/>
			<UpdateContactPopupModel
				showModel={showEditContactDetails}
				setShowModel={setShowEditContactDetails}
				cancelAction={() => {}}
				title={title}
				contact={apartmentPhoneNumber}
				contactEmail={apartmentEmail}
				credits={credits}
				apartment_id={apartment_id}
			/>
			<div
				onMouseEnter={() => {
					if (!showDeleteDiv) {
						setShowDeleteDiv(true);
					}
				}}
				onMouseLeave={() => {
					if (showDeleteDiv) {
						setShowDeleteDiv(false);
					}
				}}
				className={`border bg-white p-5 relative flex flex-col w-full  flex-wrap gap-10 justify-between font-sans items-start shadow-md ${source.className}`}
			>
				{is_admin && isEditMode && (
					<div className="absolute right-5">
						<button
							onClick={() => {
								if (isEditMode) {
									handleSave();
									return;
								}
								setIsEditMode(!isEditMode);
							}}
							className="px-4 py-2 bg-main  text-white rounded focus:outline-none"
						>
							{isEditMode ? "Save" : "Edit"}
						</button>
					</div>
				)}

				<div className="flex flex-col gap-4">
					{isEditMode ? (
						<div className="flex justify-start items-center gap-2 flex-row">
							<label
								htmlFor="name"
								className="text-xl"
							>
								Name :
							</label>
							<input
								type="text"
								value={name}
								onChange={(e) => setName(e.target.value)}
								className="text-lg border placeholder:text-gray-50 rounded px-2 py-1"
							/>
						</div>
					) : (
						<p className="text-xl">{name}</p>
					)}
					{isEditMode ? (
						<div className="flex justify-start items-center gap-4 flex-row">
							<label
								htmlFor="city"
								className="text-xl"
							>
								City :
							</label>
							<input
								type="city"
								value={cityEdit}
								onChange={(e) => setCityEdit(e.target.value)}
								className="text-md text-gray-500 border rounded px-2 py-1"
							/>
						</div>
					) : (
						<div className="hover:text-blue-500 hover:underline text-md text-gray-500 flex flex-row gap-2 justify-start items-center">
							<FaCity />
							{!city ? "Null" : city}
						</div>
					)}
					{isEditMode ? (
						<div className="flex justify-start items-center gap-4 flex-row">
							<label
								htmlFor="location"
								className="text-xl"
							>
								Location :
							</label>
							<input
								type="text"
								value={location}
								onChange={(e) => setLocation(e.target.value)}
								className="text-md text-gray-500 border rounded px-2 py-1"
							/>
						</div>
					) : (
						<a
							href={`https://www.google.com/maps/search/?api=1&query=${location}`}
							className="hover:text-blue-500 hover:underline text-md text-gray-500 flex flex-row gap-2 justify-center items-center"
						>
							<CiLocationOn />
							{location}
						</a>
					)}
				</div>
				{!isEditMode && is_admin && (
					<div
						className={`absolute transition-all ease-in-out duration-300 top-0 left-0  flex justify-center items-center ${showDeleteDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"} w-full  h-full`}
					>
						<div className="bg-black opacity-[0.5]  absolute z-11 w-full h-full"></div>
						<button
							onClick={() => {
								setIsEditMode(true);
							}}
							className="z-20 hover:cursor-pointer"
						>
							<MdEdit
								color="white"
								size={32}
							/>
						</button>
					</div>
				)}
				<div className="h-max flex w-full items-end justify-end bg-gray-100">
					<div className="grid grid-cols-1 md:grid-cols-2 place-content-end justify-end items-end w-full h-full">
						<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300">
							<Image
								src={downIcon}
								alt={""}
							/>
							<div>
								{isEditMode ? (
									<select
										value={bedroom}
										onChange={(e) => setBedroom(parseInt(e.target.value))}
										className="text-black text-sm border rounded px-2 py-1"
									>
										<option value={1}>1</option>
										<option value={2}>2</option>
										<option value={3}>3</option>
										<option value={4}>4</option>
									</select>
								) : (
									<p>{bedroom.toString()}</p>
								)}
								<p className="text-gray-400 text-sm">
									{"Bedrooms".replace(/_/g, " ")}
								</p>
							</div>
						</div>

						{features &&
							Object.entries(features)
								.filter(([key]) => key !== "apartment_id" && key !== "id")
								.map(([key, value], index) => (
									<div
										key={index}
										className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300"
									>
										<Image
											src={downIcon}
											alt={""}
										/>
										<div>
											{isEditMode ? (
												<>
													{key === "age_of_building" ? (
														<select
															value={features.age_of_building}
															onChange={(e) =>
																handleFeatureChange(key, e.target.value)
															}
															className="text-black text-sm border rounded px-2 py-1"
														>
															{Array.from({ length: 6 }, (_, i) => i + 5).map(
																(val) => (
																	<option
																		key={val}
																		value={val}
																	>
																		{val}
																	</option>
																)
															)}
														</select>
													) : key === "possession" ? (
														<select
															value={features.possession}
															onChange={(e) =>
																handleFeatureChange(key, e.target.value)
															}
															className="text-black text-sm border rounded px-2 py-1"
														>
															<option value="immediately">immediately</option>
															<option value="next month">next month</option>
															<option value="next year">next year</option>
														</select>
													) : key === "parking" ? (
														<select
															value={features.parking}
															onChange={(e) =>
																handleFeatureChange(key, e.target.value)
															}
															className="text-black text-sm border rounded px-2 py-1"
														>
															<option value="Bike and Car">Bike and Car</option>
															<option value="Only bike">Only bike</option>
															<option value="Only car">Only car</option>
															<option value="none">none</option>
														</select>
													) : key === "preferred_tenant" ? (
														<select
															value={features.preferred_tenant}
															onChange={(e) =>
																handleFeatureChange(key, e.target.value)
															}
															className="text-black text-sm border rounded px-2 py-1"
														>
															<option value="family">family</option>
															<option value="bachelors">bachelors</option>
															<option value="senior citizens">
																senior citizens
															</option>
														</select>
													) : key === "balcony" ? (
														<select
															value={features.balcony}
															onChange={(e) =>
																handleFeatureChange(key, e.target.value)
															}
															className="text-black text-sm border rounded px-2 py-1"
														>
															<option value={1}>1</option>
															<option value={2}>2</option>
															<option value={3}>3</option>
															<option value={4}>4</option>
														</select>
													) : key === "property_type" ? (
														<select
															value={features.property_type}
															onChange={(e) =>
																handleFeatureChange(key, e.target.value)
															}
															className="text-black text-sm border rounded px-2 py-1"
														>
															<option value="apartment">apartment</option>
															<option value="individual">individual</option>
															<option value="house">group house</option>
														</select>
													) : key === "posted_on" ? (
														<input
															type="date"
															value={value as string}
															onChange={(e) =>
																handleFeatureChange(
																	key as keyof apartmentFeaturesType,
																	e.target.value
																)
															}
															className="text-black text-sm border rounded px-2 py-1"
														/>
													) : (
														<input
															type="text"
															value={value as string}
															onChange={(e) =>
																handleFeatureChange(
																	key as keyof apartmentFeaturesType,
																	e.target.value
																)
															}
															className="text-black text-sm border rounded px-2 py-1"
														/>
													)}
												</>
											) : (
												<p>
													{value
														? value.toString()
															? key === "posted_on"
																? convertDateToRequiredFormat(value.toString())
																: value.toString()
															: "Null"
														: "Null"}
												</p>
											)}
											<p className="text-gray-400 text-sm">
												{key.replace(/_/g, " ")}
											</p>
										</div>
									</div>
								))}
					</div>
				</div>
				{!is_admin && (
					<div className="flex  flex-row gap-1 justify-center w-full">
						<div
							onClick={() => {
								setTitle("Contact Details");
								setPhone(apartmentPhoneNumber);
								setContactEmail(apartmentEmail);
								setShowApartmentModel(true);
							}}
							className={`w-1/2 p-2 ${is_admin ? "opacity-0" : "opacity-1"} hover:bg-orange-600 rounded-sm font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center`}
						>
							Contact
						</div>
						<a
							href={"/contact-us?id=" + apartment_id}
							className={`w-1/2 p-2 rounded-sm hover:bg-orange-600 ${is_admin ? "opacity-0" : "opacity-1"} font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center`}
						>
							Schedule Visit
						</a>
					</div>
				)}
				<div className=" w-full relative z-20">
					<div className="flex w-1/2  justify-start items-center">
						<button
							onClick={() => {
								setShowEditContactDetails(true);
							}}
							className="bg-main text-white px-4 py-2 rounded-md"
						>
							Update Contact Details
						</button>
					</div>
				</div>
			</div>
		</>
	);
};

export default ApartmentFeatures;

// "use client";

// import React, { FC, useState } from "react";
// import Image from "next/image";
// import downIcon from "@/public/Icons/Image.svg";
// import { apartmentFeaturesType } from "@/types/types";
// import { Source_Sans_3 } from "next/font/google";
// import { CiLocationOn } from "react-icons/ci";
// import { IoIosPricetag } from "react-icons/io";
// import api from "@/app/api";
// import OverlayLoading from "@/components/OverlayLoading";
// import { toast } from "react-toastify";
// import { AxiosError } from "axios";
// import { MdEdit } from "react-icons/md";
// import { convertDateToRequiredFormat } from "@/lib/helpers";
// import { FaCity } from "react-icons/fa6";

// const source = Source_Sans_3({
// 	weight: "500",
// 	subsets: ["latin"],
// });

// interface ApartmentFeaturesProps {
// 	props: apartmentFeaturesType;
// 	apartment_id: string;
// 	apartment_name: string;
// 	apartment_location: string;
// 	apartment_cost: string;
// 	is_admin: boolean;
// 	no_of_bedrooms: number;
// 	city: string;
// }

// const featuresData: apartmentFeaturesType = {
// 	age_of_building: "",
// 	parking: "",
// 	possession: "",
// 	preferred_tenant: "",
// 	property_type: "",
// 	balcony: 0,
// 	id: 0,
// 	no_of_bedrooms: 0,
// 	posted_on: null,
// };

// const ApartmentFeatures: FC<ApartmentFeaturesProps> = ({
// 	props,
// 	apartment_id,
// 	apartment_name,
// 	apartment_location,
// 	apartment_cost,
// 	is_admin,
// 	no_of_bedrooms,
// 	city,
// }) => {
// 	const [isEditMode, setIsEditMode] = useState(false);
// 	const [name, setName] = useState(apartment_name);
// 	const [location, setLocation] = useState(apartment_location);
// 	const [cost, setCost] = useState(apartment_cost);
// 	const [bedroom, setBedroom] = useState(no_of_bedrooms);
// 	const [cityEdit, setCityEdit] = useState(city);
// 	const [features, setFeatures] = useState(props ? props : featuresData);
// 	const [startLoading, setStartLoading] = useState(false);
// 	const handleFeatureChange = (
// 		key: keyof apartmentFeaturesType,
// 		value: any
// 	) => {
// 		setFeatures((prev) => ({
// 			...prev,
// 			[key]: value,
// 		}));
// 	};
// 	const [showDeleteDiv, setShowDeleteDiv] = useState(false);

// 	const handleSave = async () => {
// 		setStartLoading(true);
// 		const formdata = new FormData();

// 		if (features.age_of_building)
// 			formdata.append("age_of_building", features.age_of_building);
// 		if (features.no_of_bedrooms)
// 			formdata.append("no_of_bedrooms", features.no_of_bedrooms.toString());
// 		if (features.parking) formdata.append("parking", features.parking);
// 		if (features.possession) formdata.append("possession", features.possession);
// 		if (features.preferred_tenant)
// 			formdata.append("preferred_tenant", features.preferred_tenant);
// 		if (features.property_type)
// 			formdata.append("property_type", features.property_type);
// 		if (features.balcony)
// 			formdata.append("balcony", features.balcony.toString());
// 		let res;
// 		try {
// 			if (!props) {
// 				formdata.append("apartment_id", apartment_id);
// 				res = await api.post(`/apartment/add/features/`, formdata);
// 			} else {
// 				res = await api.patch(
// 					`/apartment/update/features/${props.id.toString()}/`,
// 					formdata
// 				);
// 			}
// 		} catch (e: any) {
// 			const error: AxiosError = e;
// 			let message = "";
// 			if (error.response?.data) {
// 				const errormessage: any = error.response?.data;
// 				if (!errormessage) {
// 					message = "Please fill in all fields";
// 					return;
// 				}
// 				Object.keys(errormessage).map((key: string, index) => {
// 					if (index == 0)
// 						message += `${key.replaceAll("_", " ").split(" ").join(" ")}: ${errormessage[key]}\n`;
// 				});
// 			} else {
// 				message = "Please fill in all fields";
// 			}
// 			toast.error(message);
// 			setStartLoading(false);
// 			return;
// 		}

// 		formdata.forEach((value, key) => {
// 			formdata.delete(key);
// 		});

// 		if (name) formdata.append("name", name);
// 		if (location) formdata.append("location", location);
// 		if (cost) formdata.append("cost", cost);
// 		if (bedroom) formdata.append("no_of_bedrooms", bedroom.toString());
// 		if (cityEdit) formdata.append("city", cityEdit);
// 		try {
// 			const res1 = await api.patch(
// 				`/apartment/update/${apartment_id}/`,
// 				formdata
// 			);
// 			setIsEditMode(false);
// 			setStartLoading(false);
// 			toast.success(
// 				"Features have been updated. Please refresh the page to view the updated results."
// 			);
// 		} catch (e: any) {
// 			toast.error("Failed to save changes");
// 			setStartLoading(false);
// 		}
// 	};
// 	return (
// 		<>
// 			{startLoading && <OverlayLoading />}
// 			<div
// 				onMouseEnter={() => {
// 					if (!showDeleteDiv) {
// 						setShowDeleteDiv(true);
// 					}
// 				}}
// 				onMouseLeave={() => {
// 					if (showDeleteDiv) {
// 						setShowDeleteDiv(false);
// 					}
// 				}}
// 				className={`border bg-white p-5 relative flex flex-col flex-wrap gap-10 justify-between font-sans items-start shadow-md ${source.className}`}
// 			>
// 				{is_admin && isEditMode && (
// 					<div className="absolute right-5">
// 						<button
// 							onClick={() => {
// 								if (isEditMode) {
// 									handleSave();
// 									return;
// 								}
// 								setIsEditMode(!isEditMode);
// 							}}
// 							className="px-4 py-2 bg-main  text-white rounded focus:outline-none"
// 						>
// 							{isEditMode ? "Save" : "Edit"}
// 						</button>
// 					</div>
// 				)}

// 				<div className="flex flex-col gap-4">
// 					{isEditMode ? (
// 						<div className="flex justify-start items-center gap-2 flex-row">
// 							<label
// 								htmlFor="name"
// 								className="text-xl"
// 							>
// 								Name :
// 							</label>
// 							<input
// 								type="text"
// 								value={name}
// 								onChange={(e) => setName(e.target.value)}
// 								className="text-lg border placeholder:text-gray-50 rounded px-2 py-1"
// 							/>
// 						</div>
// 					) : (
// 						<p className="text-xl">{name}</p>
// 					)}
// 					{isEditMode ? (
// 						<div className="flex justify-start items-center gap-4 flex-row">
// 							<label
// 								htmlFor="city"
// 								className="text-xl"
// 							>
// 								City :
// 							</label>
// 							<input
// 								type="city"
// 								value={cityEdit}
// 								onChange={(e) => setCityEdit(e.target.value)}
// 								className="text-md text-gray-500 border rounded px-2 py-1"
// 							/>
// 						</div>
// 					) : (
// 						<div className="hover:text-blue-500 hover:underline text-md text-gray-500 flex flex-row gap-2 justify-start items-center">
// 							<FaCity />
// 							{!city ? "Null" : city}
// 						</div>
// 					)}
// 					{isEditMode ? (
// 						<div className="flex justify-start items-center gap-4 flex-row">
// 							<label
// 								htmlFor="location"
// 								className="text-xl"
// 							>
// 								Location :
// 							</label>
// 							<input
// 								type="text"
// 								value={location}
// 								onChange={(e) => setLocation(e.target.value)}
// 								className="text-md text-gray-500 border rounded px-2 py-1"
// 							/>
// 						</div>
// 					) : (
// 						<a
// 							href={`https://www.google.com/maps/search/?api=1&query=${location}`}
// 							className="hover:text-blue-500 hover:underline text-md text-gray-500 flex flex-row gap-2 justify-center items-center"
// 						>
// 							<CiLocationOn />
// 							{location}
// 						</a>
// 					)}
// 				</div>
// 				{!isEditMode && is_admin && (
// 					<div
// 						className={`absolute transition-all ease-in-out duration-300 top-0 left-0  flex justify-center items-center ${showDeleteDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"} w-full  h-full`}
// 					>
// 						<div className="bg-black opacity-[0.5]  absolute z-11 w-full h-full"></div>
// 						<button
// 							onClick={() => {
// 								setIsEditMode(true);
// 							}}
// 							className="z-20 hover:cursor-pointer"
// 						>
// 							<MdEdit
// 								color="white"
// 								size={32}
// 							/>
// 						</button>
// 					</div>
// 				)}
// 				<div className="h-max flex w-full items-end justify-end bg-gray-100">
// 					<div className="grid grid-cols-1 md:grid-cols-2 place-content-end justify-end items-end w-full h-full">
// 						<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300">
// 							<Image
// 								src={downIcon}
// 								alt={""}
// 							/>
// 							<div>
// 								{isEditMode ? (
// 									<input
// 										type={"number"}
// 										defaultValue={no_of_bedrooms}
// 										onChange={(e) => setBedroom(parseInt(e.target.value))}
// 										className="text-black text-sm border rounded px-2 py-1"
// 									/>
// 								) : (
// 									<p>{no_of_bedrooms.toString()}</p>
// 								)}
// 								<p className="text-gray-400 text-sm">
// 									{"Bedrooms".replace(/_/g, " ")}
// 								</p>
// 							</div>
// 						</div>

// 						{features &&
// 							Object.entries(features)
// 								.filter(([key]) => key !== "apartment_id" && key !== "id")
// 								.map(([key, value], index) => (
// 									<div
// 										key={index}
// 										className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300"
// 									>
// 										<Image
// 											src={downIcon}
// 											alt={""}
// 										/>
// 										<div>
// 											{isEditMode ? (
// 												<input
// 													type={
// 														key === "balcony"
// 															? "number"
// 															: key === "posted_on"
// 																? "date"
// 																: "text"
// 													}
// 													value={value as string}
// 													onChange={(e) =>
// 														handleFeatureChange(
// 															key as keyof apartmentFeaturesType,
// 															e.target.value
// 														)
// 													}
// 													className="text-black text-sm border rounded px-2 py-1"
// 												/>
// 											) : (
// 												<p>
// 													{value
// 														? value.toString()
// 															? key === "posted_on"
// 																? convertDateToRequiredFormat(value.toString())
// 																: value.toString()
// 															: "Null"
// 														: "Null"}
// 												</p>
// 											)}
// 											<p className="text-gray-400 text-sm">
// 												{key.replace(/_/g, " ")}
// 											</p>
// 										</div>
// 									</div>
// 								))}
// 					</div>
// 				</div>

// 				<div className="flex flex-row gap-1 justify-center w-full">
// 					<a
// 						href={"/contact-us?id=" + apartment_id}
// 						className="w-1/2 p-2 hover:bg-orange-600 rounded-sm font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
// 					>
// 						Contact
// 					</a>
// 					<a
// 						href={"/schedule-visit"}
// 						className="w-1/2 p-2 rounded-sm hover:bg-orange-600 font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
// 					>
// 						Schedule Visit
// 					</a>
// 				</div>
// 			</div>
// 		</>
// 	);
// };

// export default ApartmentFeatures;

// import React, { FC, useState } from "react";//without button
// import Image from "next/image";
// import downIcon from "@/public/Icons/Image.svg";
// import { apartmentFeaturesType } from "@/types/types";
// import { Source_Sans_3 } from "next/font/google";
// import { CiLocationOn } from "react-icons/ci";
// import { IoIosPricetag } from "react-icons/io";

// const source = Source_Sans_3({
//   weight: "500",
//   subsets: ["latin"],
// });

// interface ApartmentFeaturesProps {
//   props: apartmentFeaturesType;
//   apartment_id: string;
//   apartment_name: string;
//   apartment_location: string;
//   isEditMode: boolean;
//   apartment_cost: string;
// }

// const ApartmentFeatures: FC<ApartmentFeaturesProps> = ({
//   props,
//   apartment_id,
//   apartment_name,
//   apartment_location,
//   isEditMode,
//   apartment_cost,
// }) => {
//   const [name, setName] = useState(apartment_name);
//   const [location, setLocation] = useState(apartment_location);
//   const [cost, setCost] = useState(apartment_cost);
//   const [features, setFeatures] = useState(props);

//   const handleFeatureChange = (key: keyof apartmentFeaturesType, value: any) => {
//     setFeatures((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };

//   return (
//     <div
//       className={`border bg-white p-5 flex flex-col flex-wrap gap-10 justify-between font-sans items-start shadow-md ${source.className}`}
//     >
//       <div className="flex flex-col gap-1">
//         {isEditMode ? (
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="text-xl border rounded px-2 py-1"
//           />
//         ) : (
//           <p className="text-xl">{name}</p>
//         )}
//         {isEditMode ? (
//           <input
//             type="text"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             className="text-md text-gray-500 border rounded px-2 py-1"
//           />
//         ) : (
//           <a
//             href={`https://www.google.com/maps/search/?api=1&query=${location}`}
//             className="hover:text-blue-500 hover:underline text-md text-gray-500 flex flex-row gap-2 justify-center items-center"
//           >
//             <CiLocationOn />
//             {location}
//           </a>
//         )}
//         {isEditMode ? (
//           <input
//             type="text"
//             value={cost}
//             onChange={(e) => setCost(e.target.value)}
//             className="text-md text-gray-500 border rounded px-2 py-1"
//           />
//         ) : (
//           <p className="text-md text-gray-500 flex flex-row gap-2 justify-start items-center">
//             <IoIosPricetag /> ${cost}
//           </p>
//         )}
//       </div>

//       {/* <div className="h-max flex w-full items-end justify-end bg-gray-100">
//         <div className="grid grid-cols-2 place-content-end justify-end items-end w-full h-full">
//           {Object.entries(features).map(([key, value], index) => (
//             <div
//               key={index}
//               className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300"
//             >
//               <Image src={downIcon} alt={""} />
//               <div>
//                 {isEditMode ? (
//                   <input
//                     type="text"
//                     value={value}
//                     onChange={(e) =>
//                       handleFeatureChange(key as keyof apartmentFeaturesType, e.target.value)
//                     }
//                     className="text-gray-400 text-sm border rounded px-2 py-1"
//                   />
//                 ) : (
//                   <p>{value}</p>
//                 )}
//                 <p className="text-gray-400 text-sm">{key.replace(/_/g, " ")}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div> */}
//       <div className="h-max flex w-full items-end justify-end bg-gray-100">
//         <div className="grid grid-cols-2 place-content-end justify-end items-end w-full h-full">
//           {Object.entries(features)
//             .filter(([key]) => key !== 'apartment_id' && key !== 'id')
//             .map(([key, value], index) => (
//               <div
//                 key={index}
//                 className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300"
//               >
//                 <Image src={downIcon} alt={""} />
//                 <div>
//                   {isEditMode ? (
//                     <input
//                       type="text"
//                       value={value as string}
//                       onChange={(e) =>
//                         handleFeatureChange(key as keyof apartmentFeaturesType, e.target.value)
//                       }
//                       className="text-gray-400 text-sm border rounded px-2 py-1"
//                     />
//                   ) : (
//                     <p>{value}</p>
//                   )}
//                   <p className="text-gray-400 text-sm">{key.replace(/_/g, " ")}</p>
//                 </div>
//               </div>
//             ))}
//         </div>
//       </div>

//       <div className="flex flex-row gap-1 justify-center w-full">
//         <a
//           href={"/contact-us?id=" + apartment_id}
//           className="w-1/2 p-2 hover:bg-orange-600 rounded-sm font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
//         >
//           Contact
//         </a>
//         <a
//           href={"/schedule-visit"}
//           className="w-1/2 p-2 rounded-sm hover:bg-orange-600 font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
//         >
//           Schedule Visit
//         </a>
//       </div>
//     </div>
//   );
// };

// export default ApartmentFeatures;
