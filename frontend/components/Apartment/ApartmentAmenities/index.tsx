"use client";
import api from "@/app/api";
import { Source_Sans_3 } from "next/font/google";
import React, { useState, FC } from "react";
import { FaCloudShowersWater } from "react-icons/fa6";
import { MdDelete, MdEdit } from "react-icons/md";
import { toast } from "react-toastify";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
	weight: "400",
	subsets: ["latin"],
});

interface ApartmentAmenitiesProps {
	amenities: string[];
	apartment_id: number;
	is_admin: boolean;
}

const ApartmentAmenities: FC<ApartmentAmenitiesProps> = ({
	amenities,
	apartment_id,
	is_admin,
}) => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [editableAmenities, setEditableAmenities] =
		useState<string[]>(amenities);
	const [nonDeletableIndexes, setNonDeletableIndexes] = useState<number[]>([]);
	const [showLoading, setShowLoading] = useState(false);
	const handleAmenityChange = (index: number, value: string) => {
		const newAmenities = [...editableAmenities];
		newAmenities[index] = value;
		setEditableAmenities(newAmenities);
	};
	const [showEditDiv, setShowEditDiv] = useState(false);
	const [showDeleteDiv, setShowDeleteDiv] = useState(false);
	const [showIndex, setShowIndex] = useState(-1);
	const handleAddAmenity = () => {
		setNonDeletableIndexes([...nonDeletableIndexes, editableAmenities.length]);
		setEditableAmenities([...editableAmenities, ""]);
	};
	const handleSubmit = async () => {
		setShowLoading(true);
		const formdata = new FormData();
		formdata.append("amenities", JSON.stringify(editableAmenities));
		try {
			const response = await api.patch(
				"/apartment/update/" + apartment_id + "/",
				formdata
			);
			toast.success("Amenities Updated Successfully");
		} catch (e: any) {
			toast.error("Failed to update Amenities" + e.message);
		}
		setShowLoading(false);
	};
	return (
		<div
			onMouseEnter={() => {
				if (!showEditDiv) {
					setShowEditDiv(true);
				}
			}}
			onMouseLeave={() => {
				if (showEditDiv) {
					setShowEditDiv(false);
				}
			}}
			className={`w-full relative min-h-72 p-4 border shadow-xl bg-white `}
		>
			<div
				className={`w-full h-16 font-sans flex justify-between items-center ${source.className}`}
			>
				<p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
					Amenities
				</p>
				{isEditMode && is_admin && (
					<button
						onClick={() => {
							if (isEditMode) {
								setNonDeletableIndexes([]);
								setShowLoading(true);
								setIsEditMode(false);
								handleSubmit();
								return;
							}
							setIsEditMode(!isEditMode);
						}}
						className="px-4 py-2 bg-main  text-white rounded focus:outline-none"
					>
						{isEditMode ? "Save" : "Edit"}
					</button>
				)}
			</div>
			<div
				className={
					"flex flex-row gap-5 flex-wrap lg:justify-start justify-center items-center"
				}
			>
				{isEditMode ? (
					<>
						{editableAmenities.map((amenity, index) => (
							<div
								key={index}
								onMouseEnter={() => {
									if (!showDeleteDiv) {
										setShowDeleteDiv(true);
										setShowIndex(index);
									}
								}}
								onMouseLeave={() => {
									if (showDeleteDiv) {
										setShowDeleteDiv(false);
										setShowIndex(-1);
									}
								}}
								className="relative md:w-32 md:h-32 w-full"
							>
								<div
									className={
										"w-full h-full md:p-0 p-4 text-center flex-col z-9 flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"
									}
								>
									<FaCloudShowersWater size={30} />
									{amenity}
									{nonDeletableIndexes.includes(index) && (
										<input
											type="text"
											value={amenity}
											onChange={(e) =>
												handleAmenityChange(index, e.target.value)
											}
											className="w-full border rounded px-2 py-1"
										/>
									)}
								</div>
								<div
									className={`absolute top-0 left-0  flex justify-center items-center ${showDeleteDiv && index == showIndex && !nonDeletableIndexes.includes(index) ? "opacity-1 z-10" : "opacity-0 z-[-1]"} w-full h-full`}
								>
									<div className="bg-black opacity-[0.5] absolute z-11 w-full h-full"></div>
									<button
										onClick={() => {
											const newAmenities = [...editableAmenities];
											newAmenities.splice(index, 1);
											setEditableAmenities(newAmenities);
										}}
										className="z-20 hover:cursor-pointer"
									>
										<MdDelete
											color="white"
											size={32}
										/>
									</button>
								</div>
							</div>
						))}
						<button
							onClick={handleAddAmenity}
							className="md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black border rounded"
						>
							+ Add Amenity
						</button>
					</>
				) : (
					editableAmenities.map((amenity, index) => (
						<div
							key={index}
							className={
								"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"
							}
						>
							<FaCloudShowersWater size={30} />
							{amenity}
						</div>
					))
				)}
			</div>
			{!isEditMode && is_admin && (
				<div
					className={`absolute transition-all ease-in-out duration-300 top-0 left-0  flex justify-center items-center ${showEditDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"} w-full  h-full`}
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
		</div>
	);
};

export default ApartmentAmenities;

// "use client";//without button
// import { Source_Sans_3 } from "next/font/google";
// import React, { useState, FC } from "react";
// import { FaCloudShowersWater } from "react-icons/fa6";

// const source = Source_Sans_3({
//   weight: "500",
//   subsets: ["latin"],
// });
// const sourceLight = Source_Sans_3({
//   weight: "400",
//   subsets: ["latin"],
// });

// interface ApartmentAmenitiesProps {
//   amenities: string[];
//   isEditMode: boolean;
// }

// const ApartmentAmenities: FC<ApartmentAmenitiesProps> = ({ amenities, isEditMode }) => {
//   const [editableAmenities, setEditableAmenities] = useState<string[]>(amenities);

//   const handleAmenityChange = (index: number, value: string) => {
//     const newAmenities = [...editableAmenities];
//     newAmenities[index] = value;
//     setEditableAmenities(newAmenities);
//   };

//   const handleAddAmenity = () => {
//     setEditableAmenities([...editableAmenities, ""]);
//   };

//   return (
//     <div className={`w-full min-h-72 p-4 border shadow-xl bg-white `}>
//       <div className={`w-full h-16 font-sans flex justify-start ${source.className}`}>
//         <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>Amenities</p>
//       </div>
//       <div className={"flex flex-row gap-5 flex-wrap lg:justify-start justify-center items-center"}>
//         {isEditMode ? (
//           <>
//             {editableAmenities.map((amenity, index) => (
//               <div key={index} className={"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"}>
//                 <FaCloudShowersWater size={30} />
//                 <input
//                   type="text"
//                   value={amenity}
//                   onChange={(e) => handleAmenityChange(index, e.target.value)}
//                   className="w-full border rounded px-2 py-1"
//                 />
//               </div>
//             ))}
//             <button onClick={handleAddAmenity} className="md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black border rounded">
//               + Add Amenity
//             </button>
//           </>
//         ) : (
//           editableAmenities.map((amenity, index) => (
//             <div key={index} className={"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"}>
//               <FaCloudShowersWater size={30} />
//               {amenity}
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ApartmentAmenities;
