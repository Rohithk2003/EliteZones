import { getServerSession } from "next-auth";
import React from "react";
import { authOptions } from "../api/auth/[...nextauth]/auth";
import Spinner from "@/components/Loaders";
import { redirect } from "next/navigation";
import { plans } from "@/constants/urls";

export default async function Credits() {
	const session = await getServerSession(authOptions);
	if (session) {
		if (session.user.credits == 0) {
			redirect(plans);
		} else {
			redirect("/apartment");
		}
	} else {
		redirect("/auth/login");
	}
	return (
		<div className="w-full h-screen flex justify-center items-center gap-10">
			<Spinner />
			Please Wait
		</div>
	);
}
