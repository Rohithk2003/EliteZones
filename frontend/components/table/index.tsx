"use client";
import api from "@/app/api";
import LoadingButton from "@/components/LoadingButton";
import PopupModel from "@/components/Model";
import { apartment } from "@/types/types";
import { AxiosError } from "axios";
import { Link, LinkIcon, LoaderCircle } from "lucide-react";
import { Session } from "next-auth";
import { revalidatePath } from "next/cache";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDebouncedCallback } from "use-debounce";
export default function ListApartmentsTable({
  apartment,
  session,
}: {
  apartment: apartment[];
  session: Session;
}) {
  const [showModel, setShowModel] = useState(false);
  const [apartmentData, setApartmentData] = useState(apartment);
  const [id, setId] = useState("");
  // const searchParams = useSearchParams();
  // const { replace } = useRouter();
  // const pathname = usePathname();
  const [startedDeleting, setStartedDeleting] = useState(false);
  const deleteApartment = async (id: string) => {
    try {
      setStartedDeleting(true);
      await api.delete(`/apartment/delete/${id}/`, {
        headers: {
          Authorization: `Bearer ${session?.access}`,
        },
      });
      setApartmentData((prevData) =>
        prevData.filter((apartment) => apartment.id.toString() !== id),
      );
      toast.success("Apartment deleted successfully.Please refresh the page.");
    } catch (e) {
      const error = e as AxiosError;
      toast("Error occurred " + error.message);
    } finally {
      setStartedDeleting(false);
    }
  };
  const handleSearch = useDebouncedCallback((term: string) => {
    // const params = new URLSearchParams(searchParams);
    // if (term) {
    //   params.set("search", term);
    // } else {
    //   params.delete("search");
    // }
    // replace(`${pathname}?${params.toString()}`);
    setApartmentData(
      apartment.filter((apartment) =>
        apartment.name.toLowerCase().includes(term.toLowerCase()),
      ),
    );
  }, 500);
  return (
    <>
      <PopupModel
        showModel={showModel}
        setShowModel={setShowModel}
        confirmAction={() => {
          deleteApartment(id);
          setShowModel(false);
        }}
        cancelAction={() => setShowModel(false)}
        title={"Delete Apartment"}
        message={"Are you sure you want to delete this apartment?"}
      />
      {!apartmentData && (
        <div className="flex justify-center items-center h-full w-full">
          <LoaderCircle />
          Loading...
        </div>
      )}
      {apartmentData && (
        <>
          <div className="flex p-3 border flex-wrap w-full  justify-center gap-5 sm:justify-between items-center flex-row">
            <p>No of apartments: {apartment.length}</p>
            <div className="relative">
              <input
                type="text"
                placeholder="Search for apartments"
                className="pl-10 border p-2 rounded-xl"
                onChange={(e) => handleSearch(e.target.value)}
              />
              <CiSearch className="absolute top-1/2 left-6 -translate-y-1/2 -translate-x-1/2" />
            </div>
          </div>

          <div className="relative w-full overflow-x-auto">
            {apartmentData && apartmentData.length == 0 ? (
              <div className="w-full p-10 h-full flex  justify-center items-center">
                No data
              </div>
            ) : (
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Apartment Id
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Link
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Apartment Name
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Apartment Address
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Apartment Price
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Apartment city
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Apartment square feet
                    </th>
                    {session.user.is_admin && (
                      <th scope="col" className="px-6 py-3">
                        {" "}
                        Owner
                      </th>
                    )}
                    <th scope="col" className="px-6 py-3">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {apartmentData &&
                    apartmentData.map((apartment: apartment, i: number) => (
                      <tr key={i} className="bg-white border-b ">
                        <td className="px-6 py-4">{apartment.id}</td>
                        <td className="px-6 py-4">
                          <a href={`/apartment/${apartment.id}`}>
                            <Link className="hover:text-blue-500"></Link>
                          </a>
                        </td>
                        <td className="px-6 py-4">{apartment.name}</td>
                        <td className="px-6 py-4">{apartment.location}</td>
                        <td className="px-6 py-4">₹ {apartment.cost}</td>
                        <td className="px-6 py-4">{apartment.city}</td>
                        <td className="px-6 py-4">{apartment.square_feet}</td>
                        {session.user.is_admin && (
                          <td className="px-6 py-4">
                            {apartment.owner?.email}
                          </td>
                        )}
                        <td className="px-6 py-4">
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              // deleteApartment(apartment.id.toString());
                              setId(apartment.id.toString());
                              setShowModel(true);
                            }}
                          >
                            <input
                              type="hidden"
                              name="id"
                              value={apartment.id}
                            />
                            {!startedDeleting ? (
                              <button className="bg-navbar w-full hover:bg-navbar/90 text-white font-bold py-2 px-4 rounded">
                                Delete
                              </button>
                            ) : (
                              <LoadingButton
                                text={"Deleting..."}
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                              />
                            )}
                          </form>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </>
  );
}
