"use client";
import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";

export default function Sidebar() {
	const [showSidebar, setShowSidebar] = useState(false);
	return (
		<div className="">
			{showSidebar ? (
				<IoMdClose
					size={32}
					onClick={() => {
						setShowSidebar(!showSidebar);
					}}
				/>
			) : (
				<GiHamburgerMenu
					onClick={() => {
						setShowSidebar(!showSidebar);
					}}
					size={32}
				/>
			)}
			<div
				className={`${showSidebar ? "translate-x-0" : "translate-x-[-200%]"} transition-all ease-in-out duration-300 absolute bg-white left-0 top-0 w-64 h-screen z-[4000]`}
			></div>
		</div>
	);
}
