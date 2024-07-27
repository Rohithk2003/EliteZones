import { Source_Sans_3 } from "next/font/google";
import { ApartmentOverviewType } from "@/types/types";
import Image from "next/image";
import downIcon from "@/public/Icons/Image.svg";
import React from "react";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});

export default function ApartmentOverview(props: {
	props: ApartmentOverviewType;
	bathroom: number;
	isEditMode: boolean;
}) {
	return (
		<div
			className={`w-full min-h-56 p-4 border shadow-xl bg-white ${source.className}`}
		>
			<div className={"w-full h-16 font-sans flex justify-start"}>
				<p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>Overview</p>
			</div>
			<div className="h-max flex w-full items-center justify-center bg-white">
				<div className="grid grid-cols-2 place-content-start  w-full h-full">
					<div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center  min-h-14 rounded ">
						<Image
							src={downIcon}
							alt={""}
							className="hidden md:block"
						/>
						<div className={"flex flex-row gap-3"}>
							<p>Furnishing Status</p>
							<p>{props.props && props.props.furnishing_status}</p>
						</div>
					</div>
					<div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center  min-h-14 rounded ">
						<Image
							src={downIcon}
							alt={""}
							className="hidden md:block"
						/>
						<div className={"flex flex-row gap-3"}>
							<p>Facing</p>
							<p>{props.props && props.props.facing}</p>
						</div>
					</div>
					<div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center  min-h-14 rounded ">
						<Image
							src={downIcon}
							alt={""}
							className="hidden md:block"
						/>
						<div className={"flex flex-row gap-3"}>
							<p>Water Supply</p>
							<p>{props.props && props.props.water_supply}</p>
						</div>
					</div>
					<div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center  min-h-14 rounded ">
						<Image
							src={downIcon}
							alt={""}
							className="hidden md:block"
						/>
						<div className={"flex flex-row gap-3"}>
							<p>Floor</p>
							<p>{props.props && props.props.floor}</p>
						</div>
					</div>
					<div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center  min-h-14 rounded ">
						<Image
							src={downIcon}
							alt={""}
							className="hidden md:block"
						/>
						<div className={"flex flex-row gap-3"}>
							<p>Bathroom</p>
							<p>{props.props && props.bathroom}</p>
						</div>
					</div>
					<div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center  min-h-14 rounded ">
						<Image
							src={downIcon}
							alt={""}
							className="hidden md:block"
						/>
						<div className={"flex flex-row gap-3"}>
							<p>Non-Veg Allowed</p>
							<p>{props.props && props.props.non_veg_allowed}</p>
						</div>
					</div>
					<div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center  min-h-14 rounded ">
						<Image
							src={downIcon}
							alt={""}
							className="hidden md:block"
						/>
						<div className={"flex flex-row gap-3"}>
							<p>Gated Security</p>
							<p>{props.props && props.props.gated_security}</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
