import api from "@/app/api";

export async function SendContactRequest(formdata: FormData, access: string) {
	const response = await api.post("/apartment/appointment/", formdata, {
		headers: {
			Authorization: `Bearer ${access}`,
			"Content-Type": "multipart/form-data",
		},
	});
	if (response.status === 200 || response.status === 201) {
		return {
			status: "success",
			message: "Your message has been sent",
		};
	} else {
		return {
			status: "error",
			message: response.data.message,
		};
	}
}
