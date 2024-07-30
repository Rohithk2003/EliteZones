"use client";
import PopupModel from "@/components/Model";
import Link from "next/link";
import { redirect, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";

export default function PaymentInterface() {
	const params = useSearchParams();
	const [title, setTitle] = React.useState(
		params.get("reason") !== null ? "Info" : "Info"
	);
	const [message, setMessage] = React.useState(
		params.get("reason")
			? params.get("reason")
			: "You dont have enough credits use contact feature"
	);
	const [showModel, setShowModel] = React.useState(true);

	return (
		<>
			<PopupModel
				showModel={showModel}
				setShowModel={setShowModel}
				confirmAction={() => {}}
				cancelAction={() => {}}
				title={title}
				message={message ? message : ""}
			/>
			<div className="w-full min-h-screen flex justify-center gap-20 items-center">
				<section className="">
					<div className="container grid gap-12 px-4 md:px-6">
						<div className="flex flex-col items-center justify-center space-y-4 text-center">
							<div className="space-y-2">
								<h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
									Choose your plan
								</h2>
								<p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
									Select the plan that best fits your needs and budget.
								</p>
							</div>
						</div>
						<div className="grid sm:grid-cols-3 gap-6">
							<div
								className="rounded-lg border bg-card text-card-foreground shadow-sm"
								data-v0-t="card"
							>
								<div className="flex flex-col space-y-1.5 p-6">
									<h3 className="whitespace-nowrap text-2xl font-semibold leading-none tracking-tight">
										Basic
									</h3>
									<p className="text-sm text-muted-foreground">
										Perfect for individuals and small teams.
									</p>
								</div>
								<div className="p-6 grid gap-4">
									<div className="text-4xl font-bold">
										$9 / <span className="text-xl font-normal">month</span>
									</div>
								</div>
								<div className="max-w-2xl flex justify-start px-6 items-center">
									<ul
										role="list"
										className="space-y-5 my-7"
									>
										<li className="flex items-center">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												2 team members
											</span>
										</li>
										<li className="flex">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												20GB Cloud storage
											</span>
										</li>
										<li className="flex">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												Integration help
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												Sketch Files
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												API Access
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												Complete documentation
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												24x7 phone & email support
											</span>
										</li>
									</ul>
								</div>
								<div className="flex items-center p-6">
									<a
										href={"/payment?plan=basic"}
										className="inline-flex  hover:bg-main/50 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-main text-white  hover:bg-main h-10 px-4 py-2 w-full"
									>
										Select
									</a>
								</div>
							</div>
							<div
								className="rounded-lg border bg-card text-card-foreground shadow-sm"
								data-v0-t="card"
							>
								<div className="flex flex-col space-y-1.5 p-6">
									<h3 className="whitespace-nowrap text-2xl font-semibold leading-none tracking-tight">
										Standard
									</h3>
									<p className="text-sm text-muted-foreground">
										Ideal for growing teams and small businesses.
									</p>
								</div>
								<div className="p-6 grid gap-4">
									<div className="text-4xl font-bold">
										$29 / <span className="text-xl font-normal">month</span>
									</div>
								</div>
								<div className="max-w-2xl flex justify-start px-6 items-center">
									<ul
										role="list"
										className="space-y-5 my-7"
									>
										<li className="flex items-center">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												2 team members
											</span>
										</li>
										<li className="flex">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												20GB Cloud storage
											</span>
										</li>
										<li className="flex">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												Integration help
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												Sketch Files
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												API Access
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												Complete documentation
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												24x7 phone & email support
											</span>
										</li>
									</ul>
								</div>
								<div className="flex items-center p-6">
									<a
										href={"/payment?plan=standard"}
										className="inline-flex  hover:bg-main/50 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-main text-white  hover:bg-main  h-10 px-4 py-2 w-full"
									>
										Select
									</a>
								</div>
							</div>
							<div
								className="rounded-lg border bg-card text-card-foreground shadow-sm"
								data-v0-t="card"
							>
								<div className="flex flex-col space-y-1.5 p-6">
									<h3 className="whitespace-nowrap text-2xl font-semibold leading-none tracking-tight">
										Pro
									</h3>
									<p className="text-sm text-muted-foreground">
										Ideal for growing teams and small businesses.
									</p>
								</div>
								<div className="p-6 grid gap-4">
									<div className="text-4xl font-bold">
										$49 / <span className="text-xl font-normal">month</span>
									</div>
								</div>
								<div className="max-w-2xl flex justify-start px-6 items-center">
									<ul
										role="list"
										className="space-y-5 my-7"
									>
										<li className="flex items-center">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												2 team members
											</span>
										</li>
										<li className="flex">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												20GB Cloud storage
											</span>
										</li>
										<li className="flex">
											<svg
												className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
												Integration help
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												Sketch Files
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												API Access
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												Complete documentation
											</span>
										</li>
										<li className="flex line-through decoration-gray-500">
											<svg
												className="flex-shrink-0 w-4 h-4 text-gray-400 dark:text-gray-500"
												aria-hidden="true"
												xmlns="http://www.w3.org/2000/svg"
												fill="currentColor"
												viewBox="0 0 20 20"
											>
												<path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
											</svg>
											<span className="text-base font-normal leading-tight text-gray-500 ms-3">
												24x7 phone & email support
											</span>
										</li>
									</ul>
								</div>
								<div className="flex items-center p-6">
									<a
										href={"/payment?plan=pro"}
										className="bg-main hover:bg-main/50 text-white inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50   hover:bg-main  h-10 px-4 py-2 w-full"
									>
										Select
									</a>
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
