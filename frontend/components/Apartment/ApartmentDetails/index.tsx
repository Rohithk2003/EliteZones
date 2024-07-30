"use client";
import api from "@/app/api";
import OverlayLoading from "@/components/OverlayLoading";
import { apartment } from "@/types/types";
import { Source_Sans_3 } from "next/font/google";
import React, { useState, useEffect, FC } from "react";
import { MdDelete, MdEdit } from "react-icons/md";
import { toast } from "react-toastify";
import { set } from "zod";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});

function formatIndianNumber(number: number | null) {
	if (!number) {
		return;
	}
	let numStr = number.toString();
	let [integerPart, fractionalPart] = numStr.split(".");
	let lastThreeDigits = integerPart.slice(-3);
	let otherDigits = integerPart.slice(0, -3);
	if (otherDigits.length > 0) {
		otherDigits = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
		integerPart = otherDigits + "," + lastThreeDigits;
	} else {
		integerPart = lastThreeDigits;
	}
	return fractionalPart ? integerPart + "." + fractionalPart : integerPart;
}

interface ApartmentDetailsProps {
	details: apartment;
	isEditMode: boolean;
	is_admin: boolean;
	apartment_id: number;
}

const ApartmentDetails: FC<ApartmentDetailsProps> = ({
	details,
	isEditMode,
	is_admin,
	apartment_id,
}) => {
	const [editMode, setEditMode] = useState(isEditMode);
	const [inside, setInside] = useState(details.inside);
	const [deposit, setDeposit] = useState(details.deposit?.toString() || "");
	const [squareFeet, setSquareFeet] = useState(details.square_feet.toString());
	const [perMonth, setPerMonth] = useState(details.per_month?.toString() || "");
	const [startLoading, setStartLoading] = useState(false);
	const [showDeleteDiv, setShowDeleteDiv] = useState(false);

	const handleSave = async () => {
		setEditMode(false);
		const formdata = new FormData();
		if (inside) formdata.append("inside", inside);
		if (deposit) formdata.append("deposit", deposit);
		if (squareFeet) formdata.append("square_feet", squareFeet);
		if (perMonth) formdata.append("per_month", perMonth);
		//
		setStartLoading(true);
		const res = await api.patch(
			"/apartment/update/" + apartment_id.toString() + "/",
			formdata
		);
		if (res.status == 200) {
			setStartLoading(false);
			toast(
				"Details have been updated. Please refresh the page to view the updated results."
			);
		} else {
			setStartLoading(false);
			alert("Failed to save reason - " + res.statusText);
		}
	};

	const data: {
		text: string | null | undefined;
		type: string;
		value: string;
		setValue: (value: string) => void;
	}[] = [
		{
			text: inside,
			type: "Inside",
			value: inside || "",
			setValue: setInside,
		},
		{
			text: formatIndianNumber(details.deposit)?.toString(),
			type: "Deposit",
			value: deposit,
			setValue: setDeposit,
		},
		{
			text: formatIndianNumber(details.square_feet)?.toString(),
			type: "Sq.Ft",
			value: squareFeet,
			setValue: setSquareFeet,
		},
		{
			text: formatIndianNumber(details.per_month)?.toString() + "/M",
			type: "Non-negotiable",
			value: perMonth,
			setValue: setPerMonth,
		},
	];
	return (
		<>
			{startLoading && <OverlayLoading />}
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
				className="w-full min-h-32 flex flex-col  justify-center items-center lg:p-5 p-0"
			>
				{editMode && (
					<div className="flex justify-end w-full xl:w-[80%] p-2">
						<button
							onClick={() => {
								handleSave();
							}}
							className="px-4 py-2 bg-main  text-white rounded focus:outline-none"
						>
							{"Save"}
						</button>
					</div>
				)}

				<div className="bg-white relative xl:w-[80%] w-full min-h-16 border font-source grid lg:grid-cols-6 grid-cols-4 items-center justify-center place-items-center shadow-xl">
					{data &&
						data.map((detail, index) => (
							<div
								key={index}
								className={`${index < data.length - 1 ? "border-r" : ""} ${
									index === 0 ? "lg:col-span-3 col-span-1" : "col-span-1"
								} ${source.className} w-full flex lg:p-3 lg:pt-2 items-center justify-center`}
							>
								<div className="flex flex-col justify-center text-wrap whitespace-break-spaces items-center">
									{editMode ? (
										<div className="flex flex-row justify-center items-center">
											{(detail.type === "Deposit" ||
												detail.type === "Non-negotiable") && <p className="text-xl pr-2">₹</p>}
											<input
												type={
													detail.type === "Deposit" ||
													detail.type === "Sq.Ft" ||
													detail.type === "Non-negotiable"
														? "number"
														: "text"
												}
												value={detail.value}
												onChange={(e) => detail.setValue(e.target.value)}
												className="block w-full px-3 py-2 border rounded"
											/>
										</div>
									) : (
										<div className="flex flex-row">
											{(detail.type === "Deposit" ||
												detail.type === "Non-negotiable") && <p>₹</p>}
											<p>{detail.text}</p>
										</div>
									)}
									<p className="text-gray-500">
										{detail.type}{" "}
										{detail.type === "Non-negotiable" ? "(per-month)" : ""}
									</p>
								</div>
							</div>
						))}
					{!editMode && is_admin && (
						<div
							className={`absolute top-0  transition-all ease-in-out duration-300 left-0  flex justify-center items-center ${showDeleteDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"} w-full  h-full`}
						>
							<div className="bg-black opacity-[0.5]  absolute z-11 w-full h-full"></div>
							<button
								onClick={() => {
									setEditMode(true);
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
				</div>
			</div>
		</>
	);
};

export default ApartmentDetails;

// "use client";//without save function
// import { apartment } from "@/types/types";
// import { Source_Sans_3 } from "next/font/google";
// import React, { useState } from "react";
// import { FC } from "react";

// const source = Source_Sans_3({
// 	weight: "500",
// 	subsets: ["latin"],
// });

// function formatIndianNumber(number: number | null) {
// 	if (!number) {
// 		return;
// 	}
// 	let numStr = number.toString();
// 	let [integerPart, fractionalPart] = numStr.split(".");
// 	let lastThreeDigits = integerPart.slice(-3);
// 	let otherDigits = integerPart.slice(0, -3);
// 	if (otherDigits.length > 0) {
// 		otherDigits = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
// 		integerPart = otherDigits + "," + lastThreeDigits;
// 	} else {
// 		integerPart = lastThreeDigits;
// 	}
// 	return fractionalPart ? integerPart + "." + fractionalPart : integerPart;
// }

// interface ApartmentDetailsProps {
// 	details: apartment;
// 	isEditMode: boolean;
// }

// const ApartmentDetails: FC<ApartmentDetailsProps> = ({ details, isEditMode }) => {
// 	const [editMode, setEditMode] = useState(false);
// 	const [inside, setInside] = React.useState(details.inside);
// 	const [deposit, setDeposit] = React.useState(
// 		details.deposit?.toString() ? details.deposit.toString() : ""
// 	);
// 	const [square_feet, setSquareFeet] = React.useState(
// 		details.square_feet.toString()
// 	);
// 	const [per_month, setPerMonth] = React.useState(
// 		details.per_month?.toString() ? details.per_month.toString() : ""
// 	);

// 	const data: {
// 		text: string | null | undefined;
// 		type: string;
// 		value: string;
// 		setValue: (value: string) => void;
// 	}[] = [
// 		{
// 			text: details.inside,
// 			type: "inside",
// 			value: inside ? inside : "",
// 			setValue: setInside,
// 		},
// 		{
// 			text: formatIndianNumber(details.deposit)?.toString(),
// 			type: "Deposit",
// 			value: deposit,
// 			setValue: setDeposit,
// 		},
// 		{
// 			text: formatIndianNumber(details.square_feet)?.toString(),
// 			type: "Sq.Ft",
// 			value: square_feet,
// 			setValue: setSquareFeet,
// 		},
// 		{
// 			text: formatIndianNumber(details.per_month)?.toString() + "/M",
// 			type: "Non-negotiable",
// 			value: per_month,
// 			setValue: setPerMonth,
// 		},
// 	];

// 	return (
// 		<div className="w-full min-h-20 flex flex-col justify-center items-center lg:p-5 p-0">
// 			<div className="flex justify-end w-full lg:w-[80%] p-2">
// 				<button
// 					onClick={() => setEditMode(!editMode)}
// 					className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 focus:outline-none"
// 				>
// 					{editMode ? "Save" : "Edit"}
// 				</button>
// 			</div>
// 			<div className="bg-white lg:w-[80%] w-full min-h-16 border font-source grid lg:grid-cols-6 grid-cols-4 items-center justify-center place-items-center shadow-xl">
// 				{data &&
// 					data.map((detail, index) => (
// 						<div
// 							key={index}
// 							className={`${index < data.length - 1 ? "border-r" : ""} ${
// 								index == 0 ? "lg:col-span-3 col-span-1" : "col-span-1"
// 							} ${source.className} w-full flex lg:p-3 lg:pt-2 items-center justify-center`}
// 						>
// 							<div className="flex flex-col justify-center text-wrap whitespace-break-spaces items-center">
// 								{editMode ? (
// 									<input
// 										type="text"
// 										value={detail.value}
// 										onChange={(e) => detail.setValue(e.target.value)}
// 										className="block w-full px-3 py-2 border rounded"
// 									/>
// 								) : (
// 									<p>{detail.text}</p>
// 								)}
// 								<p className="text-gray-500">{detail.type}</p>
// 							</div>
// 						</div>
// 					))}
// 			</div>
// 		</div>
// 	);
// };

// export default ApartmentDetails;

// "use client";//without button
// import { apartment } from "@/types/types";
// import { Source_Sans_3 } from "next/font/google";
// import React from "react";
// import { FC } from "react";

// const source = Source_Sans_3({
// 	weight: "500",
// 	subsets: ["latin"],
// });
// function formatIndianNumber(number: number | null) {
// 	if (!number) {
// 		return;
// 	}
// 	let numStr = number.toString();
// 	let [integerPart, fractionalPart] = numStr.split(".");
// 	let lastThreeDigits = integerPart.slice(-3);
// 	let otherDigits = integerPart.slice(0, -3);
// 	if (otherDigits.length > 0) {
// 		otherDigits = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
// 		integerPart = otherDigits + "," + lastThreeDigits;
// 	} else {
// 		integerPart = lastThreeDigits;
// 	}
// 	return fractionalPart ? integerPart + "." + fractionalPart : integerPart;
// }

// interface ApartmentDetailsProps {
// 	details: apartment;
// 	isEditMode: boolean;
// }
// const ApartmentDetails: FC<ApartmentDetailsProps> = ({
// 	details,
// 	isEditMode,
// }) => {
// 	const [inside, setInside] = React.useState(details.inside);
// 	const [deposit, setDeposit] = React.useState(
// 		details.deposit?.toString() ? details.deposit.toString() : ""
// 	);
// 	const [square_feet, setSquareFeet] = React.useState(
// 		details.square_feet.toString()
// 	);
// 	const [per_month, setPerMonth] = React.useState(
// 		details.per_month?.toString() ? details.per_month.toString() : ""
// 	);

// 	const data: {
// 		text: string | null | undefined;
// 		type: string;
// 		value: string;
// 		setValue: (value: string) => void;
// 	}[] = [
// 		{
// 			text: details.inside,
// 			type: "inside",
// 			value: inside ? inside : "",
// 			setValue: setInside,
// 		},
// 		{
// 			text: formatIndianNumber(details.deposit)?.toString(),
// 			type: "Deposit",
// 			value: deposit,
// 			setValue: setDeposit,
// 		},
// 		{
// 			text: formatIndianNumber(details.square_feet)?.toString(),
// 			type: "Sq.Ft",
// 			value: square_feet,
// 			setValue: setSquareFeet,
// 		},
// 		{
// 			text: formatIndianNumber(details.per_month)?.toString() + "/M",
// 			type: "Non-negotiable",
// 			value: per_month,
// 			setValue: setPerMonth,
// 		},
// 	];
// 	return (
// 		<div className="w-full min-h-20 flex justify-center items-center lg:p-5 p-0">
// 			<div className="bg-white lg:w-[80%] w-full min-h-16 border font-source grid lg:grid-cols-6 grid-cols-4 items-center justify-center place-items-center shadow-xl">
// 				{data &&
// 					data.map((detail, index) => (
// 						<div
// 							key={index}
// 							className={`${index < data.length - 1 ? "border-r" : ""} ${index == 0 ? "lg:col-span-3 col-span-1" : "col-span-1"} ${source.className} w-full flex lg:p-3 lg:pt-2 items-center justify-center`}
// 						>
// 							<div className="flex flex-col justify-center text-wrap whitespace-break-spaces items-center">
// 								{isEditMode ? (
// 									<input
// 										type="text"
// 										value={detail.value}
// 										onChange={(e) => detail.setValue(e.target.value)}
// 										className="block w-full px-3 py-2 border rounded"
// 									/>
// 								) : (
// 									<p>{detail.text}</p>
// 								)}
// 								<p className="text-gray-500">{detail.type}</p>
// 							</div>
// 						</div>
// 					))}
// 			</div>
// 		</div>
// 	);
// };
// export default ApartmentDetails;
