"use client";
import api from "@/app/api";
import OverlayLoading from "@/components/OverlayLoading";
import { Source_Sans_3 } from "next/font/google";
import React, { useEffect, useState, FC } from "react";
import { MdEdit, MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { toast } from "react-toastify";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
	weight: "400",
	subsets: ["latin"],
});

interface ApartmentDescriptionProps {
	description: string;
	apartment_id: number;
	is_admin: boolean;
}

const ApartmentDescription: FC<ApartmentDescriptionProps> = ({
	description,
	apartment_id,
	is_admin,
}) => {
	const [isEditMode, setIsEditMode] = useState(false);
	const [showViewMore, setShowViewMore] = useState(false);
	const [showFullDescription, setShowFullDescription] = useState(false);
	const [editableDescription, setEditableDescription] = useState(description);
	const [showLoading, setShowLoading] = useState(false);
	const [showDeleteDiv, setShowDeleteDiv] = useState(false);

	const handleSubmit = async () => {
		const formdata = new FormData();
		formdata.append("description", editableDescription);
		setShowLoading(true);
		const res = await api.patch(
			`/apartment/update/${apartment_id.toString()}/`,
			formdata
		);
		if (res.status === 200) {
			setShowLoading(false);

			setIsEditMode(false);
			toast.success(
				"Description has been updated. Please refresh the page to view the updated results."
			);
		} else {
			setShowLoading(false);
			toast.error("Failed to save changes" + res.data);
		}
	};
	useEffect(() => {
		const element = document.querySelector(".description");
		if (element) {
			const isOverflowing = element.scrollHeight > element.clientHeight;
			if (isOverflowing) setShowViewMore(true);
		}
	}, []);

	return (
		<>
			{showLoading && <OverlayLoading />}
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
				className={`relative w-full min-h-72 p-4 border shadow-xl bg-white`}
			>
				<div
					className={`w-full h-16 font-sans flex justify-between items-center ${source.className}`}
				>
					<p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
						Description
					</p>
					{isEditMode && is_admin && (
						<button
							onClick={() => {
								if (isEditMode) {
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
					className={`description overflow-hidden ${
						showFullDescription ? "h-max" : "h-44"
					} text-justify ${sourceLight.className}`}
				>
					{isEditMode ? (
						<textarea
							value={editableDescription}
							onChange={(e) => setEditableDescription(e.target.value)}
							className="w-full h-full border rounded p-3"
						/>
					) : (
						editableDescription
					)}
				</div>
				<div
					onClick={() => {
						setShowFullDescription(!showFullDescription);
					}}
					className={`${
						showViewMore ? "flex" : "hidden"
					} hover:cursor-pointer text-red-500 justify-center items-center w-full border-t p-2`}
				>
					Show {showFullDescription ? "Less" : "More"}{" "}
					{!showFullDescription ? (
						<MdKeyboardArrowDown size={20} />
					) : (
						<MdKeyboardArrowUp size={20} />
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
			</div>
		</>
	);
};

export default ApartmentDescription;

// "use client";//without button
// import { Source_Sans_3 } from "next/font/google";
// import React, { useEffect, useState, FC } from "react";
// import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";

// const source = Source_Sans_3({
//   weight: "500",
//   subsets: ["latin"],
// });
// const sourceLight = Source_Sans_3({
//   weight: "400",
//   subsets: ["latin"],
// });

// interface ApartmentDescriptionProps {
//   isEditMode: boolean;
//   description: string;
// }

// const ApartmentDescription: FC<ApartmentDescriptionProps> = ({
//   isEditMode,
//   description,
// }) => {
//   const [showViewMore, setShowViewMore] = useState(false);
//   const [showFullDescription, setShowFullDescription] = useState(false);
//   const [editableDescription, setEditableDescription] = useState(description);

//   useEffect(() => {
//     const element = document.querySelector(".description");
//     if (element) {
//       const isOverflowing = element.scrollHeight > element.clientHeight;
//       if (isOverflowing) setShowViewMore(true);
//     }
//   }, []);

//   return (
//     <div className={`w-full min-h-72 p-4 border shadow-xl bg-white`}>
//       <div className={`w-full h-16 font-sans flex justify-start ${source.className}`}>
//         <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>Description</p>
//       </div>
//       <div
//         className={`description overflow-hidden ${
//           showFullDescription ? "h-max" : "h-44"
//         } text-justify ${sourceLight.className}`}
//       >
//         {isEditMode ? (
//           <textarea
//             value={editableDescription}
//             onChange={(e) => setEditableDescription(e.target.value)}
//             className="w-full h-full border rounded px-2 py-1"
//           />
//         ) : (
//           editableDescription
//         )}
//       </div>
//       <div
//         onClick={() => {
//           setShowFullDescription(!showFullDescription);
//         }}
//         className={`${
//           showViewMore ? "flex" : "hidden"
//         } hover:cursor-pointer text-red-500 justify-center items-center w-full border-t p-2`}
//       >
//         Show {showFullDescription ? "Less" : "More"}{" "}
//         {!showFullDescription ? (
//           <MdKeyboardArrowDown size={20} />
//         ) : (
//           <MdKeyboardArrowUp size={20} />
//         )}
//       </div>
//     </div>
//   );
// };

// export default ApartmentDescription;
