"use client";

import React, { useEffect } from "react";
import Image from "next/image";
export default function PopupImageModel({
	showModel,
	setShowModel,
	confirmAction,
	cancelAction,
	image_url,
}: {
	showModel: boolean;
	setShowModel: any;
	confirmAction: any;
	cancelAction: any;
	image_url: string;
}) {
	useEffect(() => {
		let img: HTMLImageElement | null = document.querySelector(".zoom-in-image");
		console.log(img);
		if (img)
			img.onmousemove = function (e: any) {
				e.target.style.setProperty(
					"--x",
					(100 * e.offsetX) / e.target.offsetWidth + "%"
				);
				e.target.style.setProperty(
					"--y",
					(100 * e.offsetY) / e.target.offsetHeight + "%"
				);
			};
	}, []);
	return (
		<div
			className={`overflow-y-auto  overflow-x-hidden left-0  flex justify-center top-0 items-center fixed ${showModel ? "z-[5000] opacity-1 translate-y-0" : "opacity-0 z-[-10] translate-y-1"} transform transition-all ease-in-out duration-300    w-full h-screen`}
		>
			<div
				onClick={() => {
					setShowModel(false);
				}}
				className="bg-black absolute z-[10] top-0 left-0 w-screen h-screen opacity-[0.8]"
			></div>
			<div className="relative p-4  z-[11]  w-max ">
				<div className="relative p-4 bg-white w-max rounded-lg shadow  md:p-8">
					<div className="mb-4 text-sm font-light w-max h-[50vh]  ">
						<Image
							src={image_url}
							alt="image"
							width={2000}
							height={1000}
							className="object-cover  zoom-in-image h-full w-full bg-cover object-center"
						/>
					</div>
					<div className="justify-between items-center pt-0 space-y-4 sm:flex sm:space-y-0">
						<div className="items-center space-y-4 sm:space-x-4 sm:flex sm:space-y-0">
							<button
								id="close-modal"
								type="button"
								onClick={() => {
									setShowModel(false);
								}}
								className="py-2 px-4 w-full text-sm font-medium text-black bg-white rounded-lg border border-gray-200 sm:w-auto hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-primary-300 hover:text-gray-900 focus:z-10 "
							>
								Close
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
