import React, { useState } from "react";
import Image from "next/image";
import { MdDelete } from "react-icons/md";

export default function EditmageModel({
	showModel,
	setShowModel,
	images,
	saveImages, // new prop to handle saving images
}: {
	showModel: boolean;
	setShowModel: any;
	images: {
		id: number;
		image: string;
	}[];
	saveImages: (images: { id: number; image: string }[]) => void; // function to save images
}) {
	const [localImages, setLocalImages] = useState(images);

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (files) {
			const newImages = Array.from(files).map((file) => ({
				id: Date.now() + Math.random(), // Generate a unique ID
				image: URL.createObjectURL(file),
			}));
			setLocalImages((prevImages) => [...prevImages, ...newImages]);
		}
	};

	const handleDeleteImage = (id: number) => {
		setLocalImages((prevImages) => prevImages.filter((img) => img.id !== id));
	};

	const handleSaveChanges = () => {
		saveImages(localImages); // Call the saveImages function with updated images
		setShowModel(false); // Close the modal after saving
	};

	return (
		<div
			className={`overflow-y-auto overflow-x-hidden left-0 flex justify-center top-0 items-center fixed ${
				showModel
					? "z-[5000] opacity-1 translate-y-0"
					: "opacity-0 z-[-10] translate-y-1"
			} transform transition-all ease-in-out duration-300 w-full h-screen`}
		>
			<div
				onClick={() => {
					setShowModel(false);
				}}
				className="bg-black absolute z-[10] top-0 left-0 w-full h-full opacity-[0.8]"
			></div>
			<div className="relative p-4 z-[11] md:h-auto">
				<div className="relative p-4 bg-white rounded-lg shadow md:p-8">
					<div className="mb-4 text-sm grid grid-cols-2 gap-10 font-light">
						{(!localImages || localImages.length === 0) && (
							<div className="font-bold text-xl">
								No Images were added
							</div>
						)}
						{localImages &&
							localImages.map((image, index) => (
								<div key={index} className="relative group">
									<Image
										src={image.image}
										alt="image"
										width={2000}
										className="object-cover size-40 bg-cover object-center rounded-xl"
										height={2000}
									/>
									<div
										className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity"
										onClick={() => handleDeleteImage(image.id)}
									>
										<MdDelete
											color="white"
											size={32}
											className="cursor-pointer"
										/>
									</div>
								</div>
							))}
					</div>
					<div className="justify-between items-center pt-0 space-y-4 sm:flex sm:space-y-0">
						<div className="items-center space-y-4 sm:space-x-4 sm:flex sm:space-y-0">
							<button
								id="close-modal"
								type="button"
								onClick={() => {
									setShowModel(false);
								}}
								className="py-2 px-4 w-full text-sm font-medium text-black bg-white rounded-lg border border-gray-200 sm:w-auto hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-primary-300 hover:text-gray-900 focus:z-10"
							>
								Close
							</button>
						</div>
					</div>
					<div className="flex justify-center items-center mt-4">
						<label className="cursor-pointer bg-main hover:bg-orange-600 text-white py-2 px-4 rounded-xl">
							<input
								type="file"
								multiple
								accept="image/*"
								onChange={handleImageUpload}
								className="hidden"
							/>
							Add New Image
						</label>
					</div>
					<div className="flex justify-center items-center mt-4">
						<button
							onClick={handleSaveChanges}
							className="py-2 px-4 bg-blue-500 text-white rounded-xl hover:bg-blue-700 focus:outline-none"
						>
							Save Changes
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}




// import React, { useState } from "react";
// import Image from "next/image";
// import { MdDelete } from "react-icons/md";

// export default function EditmageModel({
// 	showModel,
// 	setShowModel,
// 	images,
// }: {
// 	showModel: boolean;
// 	setShowModel: any;
// 	images: {
// 		id: number;
// 		image: string;
// 	}[];
// }) {
// 	const [localImages, setLocalImages] = useState(images);

// 	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
// 		const files = e.target.files;
// 		if (files) {
// 			const newImages = Array.from(files).map((file) => ({
// 				id: Date.now() + Math.random(), // Generate a unique ID
// 				image: URL.createObjectURL(file),
// 			}));
// 			setLocalImages((prevImages) => [...prevImages, ...newImages]);
// 		}
// 	};

// 	const handleDeleteImage = (id: number) => {
// 		setLocalImages((prevImages) => prevImages.filter((img) => img.id !== id));
// 	};

// 	return (
// 		<div
// 			className={`overflow-y-auto overflow-x-hidden left-0 flex justify-center top-0 items-center fixed ${
// 				showModel
// 					? "z-[5000] opacity-1 translate-y-0"
// 					: "opacity-0 z-[-10] translate-y-1"
// 			} transform transition-all ease-in-out duration-300 w-full h-screen`}
// 		>
// 			<div
// 				onClick={() => {
// 					setShowModel(false);
// 				}}
// 				className="bg-black absolute z-[10] top-0 left-0 w-full h-full opacity-[0.8]"
// 			></div>
// 			<div className="relative p-4 z-[11] md:h-auto">
// 				<div className="relative p-4 bg-white rounded-lg shadow md:p-8">
// 					<div className="mb-4 text-sm grid grid-cols-2 gap-10 font-light">
// 						{(!localImages || localImages.length === 0) && (
// 							<div className="font-bold text-xl">
// 								No Images were added
// 							</div>
// 						)}
// 						{localImages &&
// 							localImages.map((image, index) => (
// 								<div key={index} className="relative group">
// 									<Image
// 										src={image.image}
// 										alt="image"
// 										width={2000}
// 										className="object-cover size-60 bg-cover object-center"
// 										height={2000}
// 									/>
// 									<div
// 										className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity"
// 										onClick={() => handleDeleteImage(image.id)}
// 									>
// 										<MdDelete
// 											color="white"
// 											size={32}
// 											className="cursor-pointer"
// 										/>
// 									</div>
// 								</div>
// 							))}
// 					</div>
// 					<div className="justify-between items-center pt-0 space-y-4 sm:flex sm:space-y-0">
// 						<div className="items-center space-y-4 sm:space-x-4 sm:flex sm:space-y-0">
// 							<button
// 								id="close-modal"
// 								type="button"
// 								onClick={() => {
// 									setShowModel(false);
// 								}}
// 								className="py-2 px-4 w-full text-sm font-medium text-black bg-white rounded-lg border border-gray-200 sm:w-auto hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-primary-300 hover:text-gray-900 focus:z-10"
// 							>
// 								Close
// 							</button>
// 						</div>
// 					</div>
// 					<div className="flex justify-center items-center mt-4">
// 						<label className="cursor-pointer bg-main text-white py-2 px-4 rounded">
// 							<input
// 								type="file"
// 								multiple
// 								accept="image/*"
// 								onChange={handleImageUpload}
// 								className="hidden"
// 							/>
// 							Add New Image
// 						</label>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }





// import React from "react";//with button
// import Image from "next/image";
// export default function EditmageModel({
// 	showModel,
// 	setShowModel,
// 	images,
// }: {
// 	showModel: boolean;
// 	setShowModel: any;
// 	images: {
// 		id: number;
// 		image: string;
// 	}[];
// }) {
// 	return (
// 		<div
// 			className={`overflow-y-auto  overflow-x-hidden left-0  flex justify-center top-0 items-center fixed ${showModel ? "z-[5000] opacity-1 translate-y-0" : "opacity-0 z-[-10] translate-y-1"} transform transition-all ease-in-out duration-300    w-full h-screen`}
// 		>
// 			<div
// 				onClick={() => {
// 					setShowModel(false);
// 				}}
// 				className="bg-black absolute z-[10] top-0 left-0 w-full h-full opacity-[0.8]"
// 			></div>
// 			<div className="relative p-4  z-[11]  md:h-auto ">
// 				<div className="relative p-4 bg-white rounded-lg shadow  md:p-8">
// 					<div className="mb-4 text-sm grid grid-cols-2 gap-10 font-light  ">
// 						{!images ||
// 							(images.length === 0 && <div className="font-bold text-xl">No Images were added</div>)}
// 						{images &&
// 							images.map((image, index) => (
// 								<div key={index}>
// 									<Image
// 										src={image.image}
// 										alt="image"
// 										width={2000}
// 										className="object-cover size-60  bg-cover object-center "
// 										height={2000}
// 									/>
// 									<div className="w-full flex justify-center items-center p-5">
// 										<button className="border bg-main text-white p-5 min-w-32 h-2 text-center flex justify-center items-center font-bold font-source rounded-xl">
// 											Delete
// 										</button>
// 									</div>
// 								</div>
// 							))}
// 					</div>
// 					<div className="justify-between items-center pt-0 space-y-4 sm:flex sm:space-y-0">
// 						<div className="items-center space-y-4 sm:space-x-4 sm:flex sm:space-y-0">
// 							<button
// 								id="close-modal"
// 								type="button"
// 								onClick={() => {
// 									setShowModel(false);
// 								}}
// 								className="py-2 px-4 w-full text-sm font-medium text-black bg-white rounded-lg border border-gray-200 sm:w-auto hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-primary-300 hover:text-gray-900 focus:z-10 "
// 							>
// 								Close
// 							</button>
// 						</div>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }
