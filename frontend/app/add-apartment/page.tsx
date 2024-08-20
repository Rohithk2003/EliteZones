import { addApartment } from "@/actions/addApartment";
import AddApartmentForm from "@/components/AddApartmentForm";
import FormButton from "@/components/AddApartmentForm";
import LoadingButton from "@/components/LoadingButton";
import { getServerSession } from "next-auth";
import React from "react";
import { toast } from "react-toastify";
import { authOptions } from "../api/auth/[...nextauth]/auth";
import { redirect } from "next/navigation";
import Spinner from "@/components/Loaders";
import { getTokenPlan } from "@/database/gettokenplan";

export default async function AddApartment() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Spinner />
        Loading..
      </div>
    );
  }
  const user = session.user;
  if (!user.is_admin) {
    console.log(user);
    if (user.token == 0) {
      console.log(session);
      redirect("/token-plan");
    } else {
      const data: {
        status: {
          status: string;
        };
      } = await getTokenPlan(user.id, session.access);
      console.log(data);
      if (data.status.status == "inactive") {
        redirect("/token-plan");
      }
    }
  }
  return <AddApartmentForm />;
}
