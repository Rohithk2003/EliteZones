"use client";
import api from "@/app/api";
import { redirect } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";
import LoadingButton from "../LoadingButton";

export default function UpdateContactPopupModel({
  showModel,
  setShowModel,
  cancelAction,
  title,
  contact,
  credits,
  contactEmail,
  apartment_id,
}: {
  showModel: boolean;
  setShowModel: any;
  cancelAction: any;
  credits: number;
  title: string;
  contact: string;
  contactEmail: string;
  apartment_id: string;
}) {
  const [startLoading, setStartLoading] = useState(false);
  const [contactNumber, setContact] = useState(contact);
  const [contactEmailApartment, setContactEmail] = useState(contactEmail);
  const handleSave = async () => {
    const formdata = new FormData();
    formdata.append("contact_no", contactNumber);
    formdata.append("apartment_id", apartment_id);
    formdata.append("email", contactEmailApartment);
    setStartLoading(true);
    const res = await api.patch(
      "/apartment/update/" + apartment_id.toString() + "/",
      formdata,
    );
    if (res.status == 200) {
      setStartLoading(false);
      toast.success(
        "Details have been updated. Please refresh the page to view the updated results.",
      );
    } else {
      setStartLoading(false);
      toast.error("Failed to save reason - " + res.statusText);
    }
  };
  return (
    <div
      className={`overflow-y-auto  overflow-x-hidden flex justify-center items-center  top-0 left-0 fixed ${showModel ? "z-[5000] opacity-1 translate-y-0" : "opacity-0 z-[-10] translate-y-1"} transform transition-all ease-in-out duration-300    w-full h-dvh`}
    >
      <div
        onClick={() => {
          setShowModel(false);
        }}
        className="bg-black absolute z-[10] top-0  left-0 w-full h-screen opacity-[0.8]"
      ></div>
      <div className="relative p-4 w-full z-[11] max-w-xl  ">
        <div className="relative p-4 bg-white rounded-lg shadow  md:p-8">
          <div className="mb-4 text-sm font-light  ">
            <h3 className="mb-3 text-2xl font-bold text-gray-900 ">{title}</h3>
            <div className="flex flex-col  justify-between gap-4">
              <div className="flex flex-row flex-wrap justify-between gap-2 items-center">
                <label className="font-bold text-lg">Phone Number</label>
                <div className="relative">
                  <input
                    type="text"
                    className="text-[16px] text-black border p-1 py-2 pl-10 rounded"
                    value={contactNumber}
                    onChange={(e) => setContact(e.target.value)}
                  />
                  <div className="absolute top-2.5 text-gray-500 left-2">
                    +91
                  </div>
                </div>
              </div>
              <div className="flex flex-row flex-wrap justify-between  gap-2 items-center">
                <label className="font-bold text-xl">Email </label>
                <div className="relative">
                  <input
                    type="text"
                    value={contactEmailApartment}
                    className="text-[16px] text-black border p-1 py-2 pl-10 rounded"
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                  <div className="absolute top-2.5 text-gray-500 left-2">@</div>
                </div>
              </div>
            </div>
          </div>
          <div className="justify-between items-center pt-0 space-y-4 sm:flex sm:space-y-0">
            <div className="items-center space-y-4 sm:space-x-4 sm:flex sm:space-y-0">
              <button
                id="close-modal"
                type="button"
                onClick={() => {
                  setShowModel(false);
                  cancelAction();
                }}
                className="py-2 px-4 w-full text-sm font-medium text-black bg-white rounded-lg border border-gray-200 sm:w-auto hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-primary-300 hover:text-gray-900 focus:z-10 "
              >
                Cancel
              </button>
              {!startLoading ? (
                <button
                  id="confirm-button"
                  type="button"
                  onClick={() => {
                    handleSave();
                  }}
                  className="py-2 px-4 w-full text-sm font-medium text-center text-black rounded-lg bg-main sm:w-auto hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300"
                >
                  Save
                </button>
              ) : (
                <LoadingButton
                  text="Saving"
                  className="py-2 px-4 w-full text-sm font-medium text-center text-black rounded-lg bg-main sm:w-auto hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
