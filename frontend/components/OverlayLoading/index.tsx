import React from "react";
import Spinner from "../Loaders";

export default function OverlayLoading() {
	return (
		<div className="w-full  h-screen fixed  left-0 top-0 z-[10000] flex justify-center items-center">
			<div className="z-2 w-full h-full bg-black opacity-[0.5] absolute "></div>
			<div className="z-1 text-white flex flex-row gap-10">
				<Spinner />
				Saving
			</div>
		</div>
	);
}
