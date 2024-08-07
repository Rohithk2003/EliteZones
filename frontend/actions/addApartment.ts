"use server";
import api from "@/app/api";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import { AxiosError } from "axios";
import { getServerSession } from "next-auth";

export async function addApartment(formdata: FormData) {
	const session = await getServerSession(authOptions);
	try {
		const res = await api.post("/apartment/add/", formdata, {
			headers: {
				"Content-Type": "multipart/form-data",
				Authorization: `Bearer ${session?.access}`,
			},
		});
		console.log(res);
		return {
			status: res.status,
			data: res.data,
	};
	} catch (error: any) {
		const errorResponse = error as AxiosError;
		return {
			status: errorResponse.status,
			error: errorResponse.response?.data,
			data: null,
		};
	}
}
