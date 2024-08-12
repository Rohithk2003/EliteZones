"use client";

import { Source_Sans_3 } from "next/font/google";
import { ApartmentOverviewType } from "@/types/types";
import Image from "next/image";
import downIcon from "@/public/Icons/Image.svg";
import React, { useState, FC } from "react";
import api from "@/app/api";
import OverlayLoading from "@/components/OverlayLoading";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import { MdDelete, MdEdit } from "react-icons/md";

const source = Source_Sans_3({
  weight: "500",
  subsets: ["latin"],
});

interface ApartmentOverviewProps {
  props: ApartmentOverviewType;
  bathroom: number;
  is_admin: boolean;
  apartment_id: number;
}

const defaultOverview: ApartmentOverviewType = {
  id: 0,
  furnishing_status: "full",
  facing: "east",
  water_supply: "full",
  floor: "",
  non_veg_allowed: "yes",
  gated_security: "yes",
};

const ApartmentOverview: FC<ApartmentOverviewProps> = ({
  props = defaultOverview,
  bathroom,
  apartment_id,
  is_admin,
}) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [overview, setOverview] = useState(props);
  const [bathroomCount, setBathroomCount] = useState(bathroom);
  const [showLoading, setShowLoading] = useState(false);
  const [showDeleteDiv, setShowDeleteDiv] = useState(false);

  const handleSubmit = async () => {
    try {
      const formdata = new FormData();
      if (overview && overview.furnishing_status)
        formdata.append(
          "furnishing_status",
          overview && overview.furnishing_status,
        );
      if (overview && overview.facing)
        formdata.append("facing", overview && overview.facing);
      if (overview && overview.water_supply)
        formdata.append("water_supply", overview && overview.water_supply);
      if (overview && overview.floor)
        formdata.append("floor", overview && overview.floor);
      if (overview && overview.non_veg_allowed)
        formdata.append(
          "non_veg_allowed",
          overview && overview.non_veg_allowed,
        );
      if (overview && overview.gated_security)
        formdata.append("gated_security", overview && overview.gated_security);
      let res;
      try {
        if (!props) {
          formdata.append("apartment_id", apartment_id.toString());
          res = await api.post("/apartment/add/overview/", formdata);
        } else {
          res = await api.patch(
            "/apartment/update/overview/" + props.id.toString() + "/",
            formdata,
          );
        }
      } catch (e: any) {
        const error: AxiosError = e;
        let message = "";
        if (error.response?.data) {
          const errormessage: any = error.response?.data;
          if (!errormessage) {
            message = "Please fill in all fields";
          }
          Object.keys(errormessage as any).map((key: string, index) => {
            if (index == 0)
              message += `${key.replaceAll("_", " ").split(" ").join(" ")}: ${errormessage[key]}\n`;
          });
        } else {
          message = "Please fill in all fields";
        }
        toast.error(message);
        setShowLoading(false);
        return;
      }

      if (res.status >= 200 && res.status < 300) {
        setShowLoading(false);
        setIsEditMode(false);
        toast.success(
          "Overview have been updated. Please refresh the page to view the updated results.",
        );
      } else {
        setShowLoading(false);
        toast.error("Failed to save changes: " + res.data);
      }
    } catch (error: any) {
      setShowLoading(false);
      toast.error("Error while saving changes: " + error.message);
    }
  };

  const handleOverviewChange = (
    key: keyof ApartmentOverviewType,
    value: any,
  ) => {
    setOverview((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <>
      {showLoading && <OverlayLoading />}
      <div
        onMouseEnter={() => {
          if (!showDeleteDiv) {
            setShowDeleteDiv(true);
          }
        }}
        onMouseLeave={() => {
          if (showDeleteDiv) {
            setShowDeleteDiv(false);
          }
        }}
        className={`w-full relative min-h-56 p-4 border shadow-xl bg-white ${source.className}`}
      >
        <div
          className={"w-full h-16 font-sans flex justify-between items-center"}
        >
          <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
            Overview
          </p>
          {isEditMode && is_admin && (
            <button
              onClick={() => {
                if (isEditMode) {
                  setShowLoading(true);
                  handleSubmit();
                } else {
                  setIsEditMode(true);
                }
              }}
              className="px-4 py-2 bg-main  text-white rounded focus:outline-none"
            >
              {isEditMode ? "Save" : "Edit"}
            </button>
          )}
        </div>
        <div className="h-max flex w-full items-center justify-center bg-white">
          <div className="grid md:grid-cols-2 grid-cols-1 place-content-start w-full h-full">
            <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
              <Image src={downIcon} alt={""} className="hidden md:block" />
              <div className={"flex flex-row gap-3"}>
                <p>Furnishing Status</p>
                {isEditMode ? (
                  <select
                    value={(overview && overview.furnishing_status) || ""}
                    onChange={(e) =>
                      handleOverviewChange("furnishing_status", e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="">Select</option>
                    <option value="full">Full</option>
                    <option value="semi">Semi</option>
                    <option value="none">None</option>
                  </select>
                ) : (
                  <p>{overview && overview.furnishing_status}</p>
                )}
              </div>
            </div>
            <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
              <Image src={downIcon} alt={""} className="hidden md:block" />
              <div className={"flex flex-row gap-3"}>
                <p>Facing</p>
                {isEditMode ? (
                  <select
                    value={(overview && overview.facing) || ""}
                    onChange={(e) =>
                      handleOverviewChange("facing", e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="">Select</option>
                    <option value="east">East</option>
                    <option value="west">West</option>
                    <option value="north">North</option>
                    <option value="south">South</option>
                  </select>
                ) : (
                  <p>{overview && overview.facing}</p>
                )}
              </div>
            </div>
            <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
              <Image src={downIcon} alt={""} className="hidden md:block" />
              <div className={"flex flex-row gap-3"}>
                <p>Water Supply</p>
                {isEditMode ? (
                  <select
                    value={(overview && overview.water_supply) || ""}
                    onChange={(e) =>
                      handleOverviewChange("water_supply", e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="">Select</option>
                    <option value="full">Full</option>
                    <option value="semi">Semi</option>
                    <option value="none">None</option>
                  </select>
                ) : (
                  <p>{overview && overview.water_supply}</p>
                )}
              </div>
            </div>
            <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
              <Image src={downIcon} alt={""} className="hidden md:block" />
              <div className={"flex flex-row gap-3"}>
                <p>Floor{isEditMode ? " (current floor / max floor )" : ""}</p>
                {isEditMode ? (
                  <input
                    type="text"
                    value={(overview && overview.floor) || ""}
                    onChange={(e) =>
                      handleOverviewChange("floor", e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  />
                ) : (
                  <p>{overview && overview.floor}</p>
                )}
              </div>
            </div>
            <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
              <Image src={downIcon} alt={""} className="hidden md:block" />
              <div className={"flex flex-row gap-3"}>
                <p>Bathroom</p>
                {isEditMode ? (
                  <input
                    type="number"
                    value={bathroomCount}
                    onChange={(e) => setBathroomCount(Number(e.target.value))}
                    className="border rounded px-2 py-1"
                  />
                ) : (
                  <p>{bathroomCount}</p>
                )}
              </div>
            </div>
            <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
              <Image src={downIcon} alt={""} className="hidden md:block" />
              <div className={"flex flex-row gap-3"}>
                <p>Non-Veg Allowed</p>
                {isEditMode ? (
                  <select
                    value={(overview && overview.non_veg_allowed) || ""}
                    onChange={(e) =>
                      handleOverviewChange("non_veg_allowed", e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                ) : (
                  <p>{overview && overview.non_veg_allowed}</p>
                )}
              </div>
            </div>
            <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
              <Image src={downIcon} alt={""} className="hidden md:block" />
              <div className={"flex flex-row gap-3"}>
                <p>Gated Security</p>
                {isEditMode ? (
                  <select
                    value={(overview && overview.gated_security) || ""}
                    onChange={(e) =>
                      handleOverviewChange("gated_security", e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                ) : (
                  <p>{overview && overview.gated_security}</p>
                )}
              </div>
            </div>
          </div>
        </div>
        {!isEditMode && is_admin && (
          <div
            className={`absolute top-0 left-0 transition-all ease-in-out duration-300  flex justify-center items-center ${showDeleteDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"} w-full  h-full`}
          >
            <div className="bg-black opacity-[0.5]  absolute z-11 w-full h-full"></div>
            <button
              onClick={() => {
                setIsEditMode(true);
              }}
              className="z-20 hover:cursor-pointer"
            >
              <MdEdit color="white" size={32} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ApartmentOverview;

// import { Source_Sans_3 } from "next/font/google";//without button
// import { ApartmentOverviewType } from "@/types/types";
// import Image from "next/image";
// import downIcon from "@/public/Icons/Image.svg";
// import React, { useState, FC } from "react";

// const source = Source_Sans_3({
//   weight: "500",
//   subsets: ["latin"],
// });

// interface ApartmentOverviewProps {
//   props: ApartmentOverviewType;
//   bathroom: number;
//   isEditMode: boolean;
// }

// // Define default values for the props
// const defaultOverview: ApartmentOverviewType = {
//   furnishing_status: "",
//   facing: "",
//   water_supply: "",
//   floor: "",
//   non_veg_allowed: "",
//   gated_security: ""
// };

// const ApartmentOverview: FC<ApartmentOverviewProps> = ({
//   props = defaultOverview,
//   bathroom,
//   isEditMode,
// }) => {
//   const [overview, setOverview] = useState(props);
//   const [bathroomCount, setBathroomCount] = useState(bathroom);

//   const handleOverviewChange = (key: keyof ApartmentOverviewType, value: any) => {
//     setOverview((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };

//   return (
//     <div className={`w-full min-h-56 p-4 border shadow-xl bg-white ${source.className}`}>
//       <div className={"w-full h-16 font-sans flex justify-start"}>
//         <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>Overview</p>
//       </div>
//       <div className="h-max flex w-full items-center justify-center bg-white">
//         <div className="grid grid-cols-2 place-content-start w-full h-full">
//           <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
//             <Image src={downIcon} alt={""} className="hidden md:block" />
//             <div className={"flex flex-row gap-3"}>
//               <p>Furnishing Status</p>
//               {isEditMode ? (
//                 <input
//                   type="text"
//                   value={overview && overview.furnishing_status || ""}
//                   onChange={(e) =>
//                     handleOverviewChange("furnishing_status", e.target.value)
//                   }
//                   className="border rounded px-2 py-1"
//                 />
//               ) : (
//                 <p>{overview && overview.furnishing_status}</p>
//               )}
//             </div>
//           </div>
//           <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
//             <Image src={downIcon} alt={""} className="hidden md:block" />
//             <div className={"flex flex-row gap-3"}>
//               <p>Facing</p>
//               {isEditMode ? (
//                 <input
//                   type="text"
//                   value={overview && overview.facing || ""}
//                   onChange={(e) =>
//                     handleOverviewChange("facing", e.target.value)
//                   }
//                   className="border rounded px-2 py-1"
//                 />
//               ) : (
//                 <p>{overview && overview.facing}</p>
//               )}
//             </div>
//           </div>
//           <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
//             <Image src={downIcon} alt={""} className="hidden md:block" />
//             <div className={"flex flex-row gap-3"}>
//               <p>Water Supply</p>
//               {isEditMode ? (
//                 <input
//                   type="text"
//                   value={overview && overview.water_supply || ""}
//                   onChange={(e) =>
//                     handleOverviewChange("water_supply", e.target.value)
//                   }
//                   className="border rounded px-2 py-1"
//                 />
//               ) : (
//                 <p>{overview && overview.water_supply}</p>
//               )}
//             </div>
//           </div>
//           <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
//             <Image src={downIcon} alt={""} className="hidden md:block" />
//             <div className={"flex flex-row gap-3"}>
//               <p>Floor</p>
//               {isEditMode ? (
//                 <input
//                   type="text"
//                   value={overview && overview.floor || ""}
//                   onChange={(e) => handleOverviewChange("floor", e.target.value)}
//                   className="border rounded px-2 py-1"
//                 />
//               ) : (
//                 <p>{overview && overview.floor}</p>
//               )}
//             </div>
//           </div>
//           <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
//             <Image src={downIcon} alt={""} className="hidden md:block" />
//             <div className={"flex flex-row gap-3"}>
//               <p>Bathroom</p>
//               {isEditMode ? (
//                 <input
//                   type="number"
//                   value={bathroomCount}
//                   onChange={(e) => setBathroomCount(Number(e.target.value))}
//                   className="border rounded px-2 py-1"
//                 />
//               ) : (
//                 <p>{bathroomCount}</p>
//               )}
//             </div>
//           </div>
//           <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
//             <Image src={downIcon} alt={""} className="hidden md:block" />
//             <div className={"flex flex-row gap-3"}>
//               <p>Non-Veg Allowed</p>
//               {isEditMode ? (
//                 <input
//                   type="text"
//                   value={overview && overview.non_veg_allowed || ""}
//                   onChange={(e) =>
//                     handleOverviewChange("non_veg_allowed", e.target.value)
//                   }
//                   className="border rounded px-2 py-1"
//                 />
//               ) : (
//                 <p>{overview && overview.non_veg_allowed}</p>
//               )}
//             </div>
//           </div>
//           <div className="bg-white lg:p-4 p-1 md:border-r-0 border-r col-span-1 border-b flex-row md:gap-2 gap-0 flex justify-start items-center min-h-14 rounded">
//             <Image src={downIcon} alt={""} className="hidden md:block" />
//             <div className={"flex flex-row gap-3"}>
//               <p>Gated Security</p>
//               {isEditMode ? (
//                 <input
//                   type="text"
//                   value={overview && overview.gated_security || ""}
//                   onChange={(e) =>
//                     handleOverviewChange("gated_security", e.target.value)
//                   }
//                   className="border rounded px-2 py-1"
//                 />
//               ) : (
//                 <p>{overview && overview.gated_security}</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ApartmentOverview;
