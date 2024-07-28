import React, { FC, useState } from "react";
import Image from "next/image";
import downIcon from "@/public/Icons/Image.svg";
import { apartmentFeaturesType } from "@/types/types";
import { Source_Sans_3 } from "next/font/google";
import { CiLocationOn } from "react-icons/ci";
import { IoIosPricetag } from "react-icons/io";

const source = Source_Sans_3({
  weight: "500",
  subsets: ["latin"],
});

interface ApartmentFeaturesProps {
  props: apartmentFeaturesType;
  apartment_id: string;
  apartment_name: string;
  apartment_location: string;
  isEditMode: boolean;
  apartment_cost: string;
}

const ApartmentFeatures: FC<ApartmentFeaturesProps> = ({
  props,
  apartment_id,
  apartment_name,
  apartment_location,
  isEditMode,
  apartment_cost,
}) => {
  const [name, setName] = useState(apartment_name);
  const [location, setLocation] = useState(apartment_location);
  const [cost, setCost] = useState(apartment_cost);
  const [features, setFeatures] = useState(props);

  const handleFeatureChange = (key: keyof apartmentFeaturesType, value: any) => {
    setFeatures((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div
      className={`border bg-white p-5 flex flex-col flex-wrap gap-10 justify-between font-sans items-start shadow-md ${source.className}`}
    >
      <div className="flex flex-col gap-1">
        {isEditMode ? (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-xl border rounded px-2 py-1"
          />
        ) : (
          <p className="text-xl">{name}</p>
        )}
        {isEditMode ? (
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="text-md text-gray-500 border rounded px-2 py-1"
          />
        ) : (
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${location}`}
            className="hover:text-blue-500 hover:underline text-md text-gray-500 flex flex-row gap-2 justify-center items-center"
          >
            <CiLocationOn />
            {location}
          </a>
        )}
        {isEditMode ? (
          <input
            type="text"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            className="text-md text-gray-500 border rounded px-2 py-1"
          />
        ) : (
          <p className="text-md text-gray-500 flex flex-row gap-2 justify-start items-center">
            <IoIosPricetag /> ${cost}
          </p>
        )}
      </div>

      {/* <div className="h-max flex w-full items-end justify-end bg-gray-100">
        <div className="grid grid-cols-2 place-content-end justify-end items-end w-full h-full">
          {Object.entries(features).map(([key, value], index) => (
            <div
              key={index}
              className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300"
            >
              <Image src={downIcon} alt={""} />
              <div>
                {isEditMode ? (
                  <input
                    type="text"
                    value={value}
                    onChange={(e) =>
                      handleFeatureChange(key as keyof apartmentFeaturesType, e.target.value)
                    }
                    className="text-gray-400 text-sm border rounded px-2 py-1"
                  />
                ) : (
                  <p>{value}</p>
                )}
                <p className="text-gray-400 text-sm">{key.replace(/_/g, " ")}</p>
              </div>
            </div>
          ))}
        </div>
      </div> */}
      <div className="h-max flex w-full items-end justify-end bg-gray-100">
        <div className="grid grid-cols-2 place-content-end justify-end items-end w-full h-full">
          {Object.entries(features)
            .filter(([key]) => key !== 'apartment_id' && key !== 'id')
            .map(([key, value], index) => (
              <div
                key={index}
                className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start min-h-14 shadow rounded border border-gray-300"
              >
                <Image src={downIcon} alt={""} />
                <div>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={value as string}
                      onChange={(e) =>
                        handleFeatureChange(key as keyof apartmentFeaturesType, e.target.value)
                      }
                      className="text-gray-400 text-sm border rounded px-2 py-1"
                    />
                  ) : (
                    <p>{value}</p>
                  )}
                  <p className="text-gray-400 text-sm">{key.replace(/_/g, " ")}</p>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="flex flex-row gap-1 justify-center w-full">
        <a
          href={"/contact-us?id=" + apartment_id}
          className="w-1/2 p-2 hover:bg-orange-600 rounded-sm font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
        >
          Contact
        </a>
        <a
          href={"/schedule-visit"}
          className="w-1/2 p-2 rounded-sm hover:bg-orange-600 font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
        >
          Schedule Visit
        </a>
      </div>
    </div>
  );
};

export default ApartmentFeatures;




// import React from "react";
// import Image from "next/image";
// import downIcon from "@/public/Icons/Image.svg";
// import { apartmentFeaturesType } from "@/types/types";
// import { Source_Sans_3 } from "next/font/google";
// import { CiLocationOn } from "react-icons/ci";
// import { IoIosPricetag } from "react-icons/io";

// const source = Source_Sans_3({
// 	weight: "500",
// 	subsets: ["latin"],
// });

// function ApartmentFeatures({
// 	props,
// 	apartment_id,
// 	apartment_name,
// 	apartment_location,
// 	isEditMode,
// 	apartment_cost,
// }: {
// 	props: apartmentFeaturesType;
// 	apartment_id: string;
// 	apartment_name: string;
// 	apartment_location: string;
// 	isEditMode: boolean;
// 	apartment_cost: string;
// }) {
// 	return (
// 		<div
// 			className={border bg-white p-5 flex flex-col flex-wrap gap-10 justify-between font-sans items-start shadow-md ${source.className}}
// 		>
// 			<div className="flex flex-col gap-1">
// 				<p className="text-xl">{apartment_name}</p>
// 				<a
// 					href={https://www.google.com/maps/search/?api=1&query=${apartment_location}}
// 					className="hover:text-blue-500 hover:underline text-md text-gray-500 flex flex-row gap-2 justify-center items-center"
// 				>
// 					<CiLocationOn />
// 					{apartment_location}
// 				</a>
// 				<p className="text-md text-gray-500 flex flex-row gap-2 justify-start items-center">
// 					<IoIosPricetag /> ${apartment_cost}
// 				</p>
// 			</div>

// 			<div className="h-max flex w-full items-end justify-end bg-gray-100">
// 				<div className="grid grid-cols-2 place-content-end justify-end items-end  w-full h-full">
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-start  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.no_of_bedrooms} bedrooms</p>
// 							<p className={"text-gray-400 text-sm"}>No of bedrooms</p>
// 						</div>
// 					</div>
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.property_type}</p>
// 							<p className={"text-gray-400 text-sm"}>Property Type</p>
// 						</div>
// 					</div>
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.preferred_tenant}</p>
// 							<p className={"text-gray-400 text-sm"}>Preferred Tenant</p>
// 						</div>
// 					</div>
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.possession}</p>
// 							<p className={"text-gray-400 text-sm"}>Possession</p>
// 						</div>
// 					</div>
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.parking}</p>
// 							<p className={"text-gray-400 text-sm"}>Parking</p>
// 						</div>
// 					</div>
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.age_of_building}</p>
// 							<p className={"text-gray-400 text-sm"}>Age of building</p>
// 						</div>
// 					</div>
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.balcony}</p>
// 							<p className={"text-gray-400 text-sm"}>No of balconies</p>
// 						</div>
// 					</div>
// 					<div className="bg-white md:p-4 p-1 col-span-1 flex-row gap-2 flex justify-start items-center  min-h-14 shadow rounded border border-gray-300">
// 						<Image
// 							src={downIcon}
// 							alt={""}
// 						/>
// 						<div>
// 							<p>{props.posted_on.toString()} </p>
// 							<p className={"text-gray-400 text-sm"}>Posted On</p>
// 						</div>
// 					</div>
// 				</div>
// 			</div>
// 			<div className={"flex flex-row gap-1 justify-center w-full "}>
// 				<a
// 					href={"/contact-us?id=" + apartment_id}
// 					className={
// 						"w-1/2 p-2 hover:bg-orange-600 rounded-sm font-source bg-main border border-main hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
// 					}
// 				>
// 					Contact
// 				</a>
// 				<a
// 					href={"/schedule-visit"}
// 					className={
// 						"w-1/2 p-2 rounded-sm hover:bg-orange-600 font-source bg-main border border-main  hover:cursor-pointer transition-all ease-in-out duration-300 text-white text-center"
// 					}
// 				>
// 					Schedule Visit
// 				</a>
// 			</div>
// 		</div>
// 	);
// }

// export default ApartmentFeatures;
