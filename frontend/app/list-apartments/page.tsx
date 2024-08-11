import React from "react";
import api from "../api";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/auth";
import { redirect } from "next/navigation";
import ListApartmentsTable from "../../components/table";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apartment } from "@/types/types";
export default async function ListApartments() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/auth/login");
  }
  let res;
  if (!session.user.is_admin) {
    res = await api.get("/apartment/list", {
      headers: {
        Authorization: `Bearer ${session?.access}`,
      },
    });
  } else {
    res = await api.get("/apartment/admin/list/", {
      headers: {
        Authorization: `Bearer ${session?.access}`,
      },
    });
  }
  return (
    <>
      <ToastContainer />
      <div className="flex justify-start flex-col items-start p-10 h-screen">
        <h1 className="text-2xl font-bold text-center w-full font-inter py-10">
          Your Apartments
        </h1>
        <ListApartmentsTable apartment={res.data} session={session} />
      </div>
    </>
  );
}
