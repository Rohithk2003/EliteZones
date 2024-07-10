import { NextResponse } from "next/server";
import api from "@/app/api";

export async function POST(request: Request): Promise<
	NextResponse<{
		status: number;
		message: {
			details: string;
		};
	}>
> {
	const { username, password, email } = await request.json();
	try {
		const res = await api.post("/api/auth/register/", {
			username,
			password,
			email,
		});
		if (res.status === 201) {
			return NextResponse.json({
				status: 200,
				message: {
					details: "Success",
				},
			});
		} else {
			return NextResponse.json({
				status: 200,
				message: res.data,
			});
		}
	} catch (e) {
		return NextResponse.json({
			status: 200,
			message: {
				details: "Something went wrong",
			},
		});
	}
}
