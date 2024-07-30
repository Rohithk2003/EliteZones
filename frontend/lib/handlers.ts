"use server";

import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function CheckLoggedIn() {
	const session = await getServerSession(authOptions);
	if (!session) {
		redirect(
			"/auth/login?callbackUrl=https%3A%2F%2Felitezones-rohithk2003-rohithk2003s-projects.vercel.app"
		);
	}
}
