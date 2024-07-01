"use client";
import { Session } from "next-auth";
import Link from "next/link";
import { useState } from "react";
import { RxAvatar } from "react-icons/rx";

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
							setShowDropDown(!showDropDown);
						}}
						className={"flex flex-row justify-end items-center gap-5"}
					>
						<span className="inline-flex items-center justify-center bg-gray-200 rounded-md  size-10 text-sm font-semibold leading-none  ">
							<RxAvatar
								size={32}
								className="text-black"
							/>
						</span>
					</div>
				) : (
					<div className={"flex flex-row justify-end items-center gap-5"}>
						<Link href={"/auth/login"}>
							<div
								className={
									" hover:bg-black  text-black border transition-all duration-300 ease-in-out hover:bg-black hover:text-white border-gray-500 text-sm font-inter rounded-md  min-w-20 h-10 p-3 flex items-center justify-center"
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
				className={`top-10 right-0 bg-white h-64 w-44 rounded-md shadow-xl border z-[1000] ${showDropDown ? "absolute" : "hidden"}`}
			>
				<div className="p-2 ">
					<span className="font-bold">Signed in as</span>
					<div className="w-full text-end ">{session?.user.username}</div>
				</div>
				<ul>
					<li className="p-2  hover:bg-gray-300 rounded-md ">Sign out</li>
				</ul>
			</div>
		</div>
	);
}
