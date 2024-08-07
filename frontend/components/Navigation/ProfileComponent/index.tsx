"use client";
import { Session } from "next-auth";
import Link from "next/link";
import { useState } from "react";
import { RxAvatar } from "react-icons/rx";
import { Ellipse_12 } from "@/components/Navigation/Icons/Profile";
import { PiCoin } from "react-icons/pi";
export default function ProfileComponent({
	session,
}: {
	session: Session | null;
}) {
	const [showDropDown, setShowDropDown] = useState(false);
	console.log(session);
	return (
		<div className="relative bg-navbar text-white">
			<div className={""}>
				{session ? (
					<div
						onClick={() => {
							let el = document.getElementsByClassName("dropdown")[0];
							if (el.classList.contains("opacity-0") && showDropDown) {
								el.classList.remove("opacity-0");
								el.classList.remove("z-[-100]");
								el.classList.add("opacity-1");
							} else {
								setShowDropDown(!showDropDown);
							}
						}}
						className={`flex font-sans flex-row justify-end items-center gap-5  transition-all ease-in-out duration-700`}
					>
						<span
							className={`inline-flex items-center justify-center rounded-md  size-10 text-sm font-semibold leading-none 0  transition-all ease-in-out duration-700`}
						>
							<div
								tabIndex={0}
								role="button"
								className="btn btn-ghost btn-circle avatar"
							>
								<div className="w-10 rounded-full">
									{session.user.gender === "Male" ? (
										<img
											className="object-cover rounded-full ring ring-gray-300 dark:ring-gray-600"
											src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=4&w=880&h=880&q=100"
											alt=""
										/>
									) : (
										<img
											className="object-cover rounded-full ring ring-gray-300 dark:ring-gray-600"
											src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&h=764&q=100"
											alt=""
										/>
									)}
								</div>
							</div>
						</span>
					</div>
				) : (
					<div className={"flex flex-row justify-end items-center gap-5"}>
						<Link href={"/auth/login"}>
							<div
								className={
									" hover:bg-black  text-white border transition-all duration-300 ease-in-out  hover:text-white border-gray-500 text-sm font-sans rounded-md  min-w-20 h-10 p-3 flex items-center justify-center"
								}
							>
								Login
							</div>
						</Link>
						<Link href={"/auth/register"}>
							<button
								className={
									" text-white border transition-all duration-300 ease-in-out border-gray-500  hover:bg-black hover:text-white font-sans rounded-md  min-w-20 h-10 p-3 flex items-center justify-center"
								}
							>
								Register
							</button>
						</Link>
					</div>
				)}
			</div>
			<div
				className={`dropdown top-10 right-0 bg-navbar transition-all ease-in-out duration-500 overflow-hidden  rounded-xl shadow-xl min-w-64 h-max   z-[1000] ${showDropDown ? "opacity-1 absolute" : "opacity-0 z-[-100] hidden"}`}
			>
				<div className="p-3.5  font-sans flex flex-col gap-1.5">
					<div className="flex flex-row justify-between items-center">
						<p>{session?.user.username}</p>
						<div className="font-mono text-md items-center justify-center flex-row gap-1 flex">
							<PiCoin />
							{session?.user.credits}
						</div>
					</div>
					<div className="text-sm text-gray-500">{session?.user.email}</div>
					<div className="text-sm text-gray-500">
						{session?.user.is_admin
							? "Admin"
							: session?.user.is_payment_completed
								? "Pro user"
								: "Basic user"}
					</div>
				</div>
				<ul className="p-2">
					{session?.user.is_admin && (
						<>
							<Link
								href={"/add-apartment"}
								className="relative  select-none px-2 py-2.5 text-sm outline-none transition-colors rounded-lg hover:bg-zinc-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3"
							>
								Add Apartment
							</Link>
							<Link
								href={"/contact-requests"}
								className="relative  select-none px-2 py-2.5 text-sm outline-none transition-colors rounded-lg hover:bg-zinc-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3"
							>
								Contact Requests
							</Link>
						</>
					)}

					<Link
						href={"/logout"}
						className="relative  select-none px-2 py-2.5 text-sm outline-none transition-colors rounded-lg hover:bg-zinc-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3"
					>
						Sign out
					</Link>
				</ul>
			</div>
		</div>
	);
}
