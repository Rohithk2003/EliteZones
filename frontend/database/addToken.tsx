import api from "@/app/api";
import { AxiosError } from "axios";

export async function AddToken({
  formdata,
  accessToken,
}: {
  formdata: FormData;
  accessToken: string;
}) {
  try {
    const res = await api.post("/api/token-add-apartment/", formdata, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return {
      status: 200,
      message: "Payment  added successfully",
      data: res.data,
    };
  } catch (error) {
    const errorMessage = error as AxiosError;
    return {
      status: 400,
      message: errorMessage.response?.data,
    };
  }
}
