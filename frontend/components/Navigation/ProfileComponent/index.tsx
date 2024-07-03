"use client";
import { Session } from "next-auth";
import Link from "next/link";
import { useState } from "react";
import { RxAvatar } from "react-icons/rx";
import { Ellipse_12, Flower_4 } from "@/components/Navigation/Icons/Profile";

export default function ProfileComponent({
	session,
}: {
	session: Session | null;
}) {
	const [showDropDown, setShowDropDown] = useState(false);
	return (
		<div className="relative">
			<div className={""}>
				{session ? (
					<div
						onClick={() => {
							let el = document.getElementsByClassName("dropdown")[0];
							if (el.classList.contains("opacity-0") && showDropDown) {
								el.classList.remove("opacity-0");
								el.classList.add("opacity-1");
							} else {
								setShowDropDown(!showDropDown);
							}
						}}
						className={`flex flex-row justify-end items-center gap-5 ${showDropDown ? "rotate-180	" : "rotate-0	"} transition-all ease-in-out duration-700`}
					>
						<span
							className={`inline-flex items-center justify-center rounded-md  size-10 text-sm font-semibold leading-none 0 ${showDropDown ? "rotate-180	" : "rotate-180	"} transition-all ease-in-out duration-700`}
						>
							<Ellipse_12
								size={0}
								className={`${showDropDown ? "rotate-180	" : "rotate-180	"} w-5 h-5 transition-all ease-in-out duration-700`}
							/>
						</span>
					</div>
				) : (
					<div className={"flex flex-row justify-end items-center gap-5"}>
						<Link href={"/auth/login"}>
							<div
								className={
									" hover:bg-black  text-black border transition-all duration-300 ease-in-out  hover:text-white border-gray-500 text-sm font-inter rounded-md  min-w-20 h-10 p-3 flex items-center justify-center"
								}
							>
								Login
							</div>
						</Link>
						<Link href={"/auth/login"}>
							<button
								className={
									" text-black border transition-all duration-300 ease-in-out border-gray-500  hover:bg-black hover:text-white font-inter rounded-md  min-w-20 h-10 p-3 flex items-center justify-center"
								}
							>
								Register
							</button>
						</Link>
					</div>
				)}
			</div>
			<div
				className={`dropdown top-10 right-0 bg-white transition-all ease-in-out duration-500 overflow-hidden  rounded-xl shadow-xl w-64 h-64 border absolute z-[1000] ${showDropDown ? "opacity-1" : "opacity-0"}`}
			>
				<div className="p-3.5 border-b">
					<div className="">{session?.user.username}</div>
				</div>
				<ul className="p-2">
					<li className="relative  select-none px-2 py-2.5 text-sm outline-none transition-colors rounded-lg hover:bg-zinc-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3">
						Settings
					</li>
					<li className="relative  select-none px-2 py-2.5 text-sm outline-none transition-colors rounded-lg hover:bg-zinc-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3">
						Sign out
					</li>
				</ul>
			</div>
		</div>
	);
}
