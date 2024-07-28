
"use client";
import { Source_Sans_3 } from "next/font/google";
import React, { useState, FC } from "react";
import { FaCloudShowersWater } from "react-icons/fa6";

const source = Source_Sans_3({
  weight: "500",
  subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
  weight: "400",
  subsets: ["latin"],
});

interface ApartmentAmenitiesProps {
  amenities: string[];
}

const ApartmentAmenities: FC<ApartmentAmenitiesProps> = ({ amenities }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editableAmenities, setEditableAmenities] = useState<string[]>(amenities);

  const handleAmenityChange = (index: number, value: string) => {
    const newAmenities = [...editableAmenities];
    newAmenities[index] = value;
    setEditableAmenities(newAmenities);
  };

  const handleAddAmenity = () => {
    setEditableAmenities([...editableAmenities, ""]);
  };

  return (
    <div className={`w-full min-h-72 p-4 border shadow-xl bg-white `}>
      <div className={`w-full h-16 font-sans flex justify-between items-center ${source.className}`}>
        <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>Amenities</p>
        <button
          onClick={() => setIsEditMode(!isEditMode)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 focus:outline-none"
        >
          {isEditMode ? "Save" : "Edit"}
        </button>
      </div>
      <div className={"flex flex-row gap-5 flex-wrap lg:justify-start justify-center items-center"}>
        {isEditMode ? (
          <>
            {editableAmenities.map((amenity, index) => (
              <div key={index} className={"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"}>
                <FaCloudShowersWater size={30} />
                <input
                  type="text"
                  value={amenity}
                  onChange={(e) => handleAmenityChange(index, e.target.value)}
                  className="w-full border rounded px-2 py-1"
                />
              </div>
            ))}
            <button onClick={handleAddAmenity} className="md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black border rounded">
              + Add Amenity
            </button>
          </>
        ) : (
          editableAmenities.map((amenity, index) => (
            <div key={index} className={"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"}>
              <FaCloudShowersWater size={30} />
              {amenity}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ApartmentAmenities;







// "use client";//without button
// import { Source_Sans_3 } from "next/font/google";
// import React, { useState, FC } from "react";
// import { FaCloudShowersWater } from "react-icons/fa6";

// const source = Source_Sans_3({
//   weight: "500",
//   subsets: ["latin"],
// });
// const sourceLight = Source_Sans_3({
//   weight: "400",
//   subsets: ["latin"],
// });

// interface ApartmentAmenitiesProps {
//   amenities: string[];
//   isEditMode: boolean;
// }

// const ApartmentAmenities: FC<ApartmentAmenitiesProps> = ({ amenities, isEditMode }) => {
//   const [editableAmenities, setEditableAmenities] = useState<string[]>(amenities);

//   const handleAmenityChange = (index: number, value: string) => {
//     const newAmenities = [...editableAmenities];
//     newAmenities[index] = value;
//     setEditableAmenities(newAmenities);
//   };

//   const handleAddAmenity = () => {
//     setEditableAmenities([...editableAmenities, ""]);
//   };

//   return (
//     <div className={`w-full min-h-72 p-4 border shadow-xl bg-white `}>
//       <div className={`w-full h-16 font-sans flex justify-start ${source.className}`}>
//         <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>Amenities</p>
//       </div>
//       <div className={"flex flex-row gap-5 flex-wrap lg:justify-start justify-center items-center"}>
//         {isEditMode ? (
//           <>
//             {editableAmenities.map((amenity, index) => (
//               <div key={index} className={"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"}>
//                 <FaCloudShowersWater size={30} />
//                 <input
//                   type="text"
//                   value={amenity}
//                   onChange={(e) => handleAmenityChange(index, e.target.value)}
//                   className="w-full border rounded px-2 py-1"
//                 />
//               </div>
//             ))}
//             <button onClick={handleAddAmenity} className="md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black border rounded">
//               + Add Amenity
//             </button>
//           </>
//         ) : (
//           editableAmenities.map((amenity, index) => (
//             <div key={index} className={"md:w-32 md:h-32 w-full md:p-0 p-4 text-center flex-col flex gap-2 justify-center items-center bg-gray-200 text-sm text-black"}>
//               <FaCloudShowersWater size={30} />
//               {amenity}
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ApartmentAmenities;
