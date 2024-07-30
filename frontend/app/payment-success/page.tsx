"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import React from "react";

export default function PaymentSuccess() {
	const [statusUpdated, setStatusUpdated] = useState(false);
	useEffect(() => {
	}, []);
	return (
		<div>
			<div className="flex min-h-[100dvh] flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-md text-center">
					<div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-500">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							className="h-8 w-8 text-white"
						>
							<path d="M20 6 9 17l-5-5"></path>
						</svg>
					</div>
					<h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
						Payment Successful
					</h1>
					<p className="mt-4 text-muted-foreground">
						Your payment was processed successfully. You can now continue to the
						next step.
					</p>
					<div className="mt-6">
						<div
							className="inline-flex bg-main hover:bg-main/80 hover:cursor-pointer text-white items-center rounded-xl px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
							rel="ugc"
						>
							Continue
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
