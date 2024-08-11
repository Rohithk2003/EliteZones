import api from "@/app/api";

export async function getTokenPlan(userId: string, access: string) {
  const formdata = new FormData();

  formdata.append("id", userId);
  try {
    const res = await api.get("/api/validity/" + 1, {
      headers: {
        Authorization: `Bearer ${access}`,
      },
    });
    return {
      status: res.data,
    };
  } catch (error) {
    console.log(error);
    return {
      status: "expired",
    };
  }
}
