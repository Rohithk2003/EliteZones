import React from "react";
import api from "../api";

import { NoDataFoundWithoutButton } from "@/components/component/no-data-found-without-button";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/auth";
import Spinner from "@/components/Loaders";
import { IoFileTrayOutline } from "react-icons/io5";
interface appointment {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  apartment_id: {
    id: number;
    name: string;
  };
  user_id: number;
}
export default async function ContactRequests() {
  try {
    const session = await getServerSession(authOptions);
    const res = await api.get("/apartment/appointment/", {
      headers: {
        Authorization: `Bearer ${session?.access}`,
      },
    });
    return (
      <div className="w-full min-h-screen ">
        <h1 className="text-2xl lg:p-5 font-bold py-5 px-2 font-source text-start">
          Contact Requests
        </h1>
        <div className="overflow-x-auto border mx-auto container">
          <table className="w-full divide-y-2 divide-gray-200 bg-white text-sm">
            <thead className="text-left">
              <tr className="divide-x-2">
                <th className="px-4 py-2 font-medium text-gray-900">
                  Appointment Id
                </th>
                <th className="px-4 py-2 font-medium text-gray-900">
                  Apartment Name
                </th>
                <th className="px-4 py-2 font-medium text-gray-900">
                  Customer Name
                </th>
                <th className="px-4 py-2 font-medium text-gray-900">
                  Customer Email
                </th>
                <th className="px-4 py-2 font-medium text-gray-900">
                  Customer Phone
                </th>
                <th className="px-4 py-2 font-medium text-gray-900">
                  Customer Message
                </th>
              </tr>
            </thead>
            {!res.data && (
              <tbody>
                <tr>
                  <td colSpan={5} className="w-full h-full">
                    <div className="w-full h-full flex justify-center items-center">
                      <Spinner />
                      Loading..
                    </div>
                  </td>
                </tr>
              </tbody>
            )}
            <tbody>
              {res.data && res.data.length === 0 && (
                <tr>
                  <td colSpan={5} className="w-full h-full">
                    <div className="flex flex-col items-center justify-center h-[50vh]">
                      <IoFileTrayOutline size={30} />
                      <h3 className="mt-4 text-xl font-semibold">
                        No data found
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        It looks like there is no data to display at the moment.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

            <tbody className="divide-y x divide-gray-200">
              {res.data &&
                res.data.map((appointment: appointment, index: number) => (
                  <tr key={index} className="p-5 divide-x-2">
                    <td className="whitespace-nowrap px-4 py-2 font-medium text-gray-900">
                      {appointment.id}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 text-gray-700">
                      {appointment.apartment_id.name}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 text-gray-700">
                      {appointment.name}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 text-gray-700">
                      {appointment.email}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 text-gray-700">
                      {appointment.phone}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 text-gray-700">
                      {appointment.message}
                    </td>
                    {/* <td className="flex justify-center items-center p-2">
											<button className="bg-main text-white p-2 rounded ">
												Send Message
											</button>
										</td> */}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (e) {
    return <NoDataFoundWithoutButton />;
  }
}
