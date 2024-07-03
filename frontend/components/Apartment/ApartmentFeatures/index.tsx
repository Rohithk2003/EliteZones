import React from "react";
import Image from "next/image";
import downIcon from "@/public/Icons/Image.svg";
import { apartmentFeaturesType } from "@/types/types";
import { Source_Sans_3 } from "next/font/google";
const source = Source_Sans_3({
  weight: "500",
  subsets: ["latin"],
});
function ApartmentFeatures(props: apartmentFeaturesType) {
  return (
    <div
      className={`border bg-white p-5 flex flex-col gap-10 justify-start font-sans items-start shadow-md ${source.className}`}
    >
      <div className="h-max flex w-full items-center justify-center bg-gray-100">
        <div className="grid grid-cols-2 place-content-start  w-full h-full">
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.no_of_bedrooms} bedrooms</p>
              <p className={"text-gray-400 text-sm"}>No of bedrooms</p>
            </div>
          </div>
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.property_type}</p>
              <p className={"text-gray-400 text-sm"}>Property Type</p>
            </div>
          </div>
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.preferred_tenant}</p>
              <p className={"text-gray-400 text-sm"}>Preferred Tenant</p>
            </div>
          </div>
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.possession}</p>
              <p className={"text-gray-400 text-sm"}>Possession</p>
            </div>
          </div>
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.parking}</p>
              <p className={"text-gray-400 text-sm"}>Parking</p>
            </div>
          </div>
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.age_of_building}</p>
              <p className={"text-gray-400 text-sm"}>Age of building</p>
            </div>
          </div>
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.balcony}</p>
              <p className={"text-gray-400 text-sm"}>No of balconies</p>
            </div>
          </div>
          <div className="bg-white p-4 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
            <Image src={downIcon} alt={""} />
            <div>
              <p>{props.posted_on.toString()} </p>
              <p className={"text-gray-400 text-sm"}>Posted On</p>
            </div>
          </div>
        </div>
      </div>
      <div className={"flex flex-row gap-1 justify-center w-full "}>
        <button
          className={
            "w-1/2 p-2 rounded-sm font-source bg-[#FD3752] border border-[#FD3752] hover:bg-red-700 transition-all ease-in-out duration-300 text-white text-center"
          }
        >
          Contact
        </button>
        <button
          className={
            "w-1/2 p-2 rounded-sm font-source bg-[#FD3752] border border-[#FD3752]  hover:bg-red-700 transition-all ease-in-out duration-300 text-white text-center"
          }
        >
          Schedule Visit
        </button>
      </div>
    </div>
  );
}

export default ApartmentFeatures;
