"use client";

import { FC, useState } from "react";
import { apartment } from "@/types/types";
import Image from "next/image";
import api from "@/app/api";
import OverlayLoading from "@/components/OverlayLoading";

interface ApartmentNearbyProps {
  props: apartment;
}

const ApartmentNearby: FC<ApartmentNearbyProps> = ({ props }) => {
  console.log(props)
  const [isEditMode, setIsEditMode] = useState(false);
  const [nearby, setNearby] = useState(props.nearby);
  const [image, setImage] = useState(props.images[0].image || "/Apartment/test.jpg");
  const [startLoading, setStartLoading] = useState(false);

  const handleNearbyChange = (index: number, value: string) => {
    const newNearby = [...nearby];
    newNearby[index] = value;
    setNearby(newNearby);
  };

  const handleAddNearby = () => {
    setNearby([...nearby, ""]);
  };

  const handleSave = async () => {
    const formData = new FormData();
    if (image && !image.includes("http")) formData.append("image", image);
    if (nearby) formData.append("nearby", JSON.stringify(nearby));
    const res = await api.patch(`/apartment/update/${props.id}/`, formData);
    if (res.status == 200) {
      setIsEditMode(false);
      setStartLoading(false);
    } else {
      setStartLoading(false);
      alert("Failed to save changes" + res.data);
    }
  };

  return (
    <>
      {startLoading && <OverlayLoading />}
      <div className="flex flex-col items-center justify-center p-4 xl:max-w-2xl w-full">
        <div className="flex justify-end w-full">
          <button
            onClick={() => {
              if (isEditMode) {
                setStartLoading(true);
                handleSave();
                return;
              }
              setIsEditMode(!isEditMode);
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 focus:outline-none"
          >
            {isEditMode ? "Save" : "Edit"}
          </button>
        </div>
        <div className="flex justify-start flex-wrap items-start w-full h-full object-fit">
          {isEditMode ? (
            <div className="w-full">
              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
                className="block w-full px-2 py-1 border rounded mb-2"
              />
              <Image
                src={image}
                alt="apartment"
                width={2000}
                height={2000}
                className="object-cover w-full h-full bg-cover object-center"
              />
            </div>
          ) : (
            <Image
              src={image}
              alt="apartment"
              width={2000}
              height={2000}
              className="object-cover w-full h-full bg-cover object-center"
            />
          )}
        </div>

        <div className="flex justify-center flex-row text-sm items-center gap-2 p-2">
          <p className="text-sm w-14">Nearby: </p>
          <ul className="flex flex-row flex-wrap gap-2 w-full">
            {nearby &&
              nearby.map((amenity, index) => (
                <li
                  key={index}
                  className="bg-[#F2F2F2] text-black w-max text-xs flex justify-end rounded-md p-1 items-center"
                >
                  {isEditMode ? (
                    <input
                      type="text"
                      value={amenity}
                      onChange={(e) => handleNearbyChange(index, e.target.value)}
                      className="block w-full px-2 py-1 border rounded"
                    />
                  ) : (
                    amenity
                  )}
                </li>
              ))}
          </ul>
          {isEditMode && (
            <button
              onClick={handleAddNearby}
              className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-700 focus:outline-none"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default ApartmentNearby;



// import { FC, useState } from 'react';//without button
// import { apartment } from "@/types/types";
// import Image from "next/image";

// interface ApartmentNearbyProps {
//   props: apartment;
//   isEditMode: boolean;
// }

// const ApartmentNearby: FC<ApartmentNearbyProps> = ({ props, isEditMode }) => {
//   const [nearby, setNearby] = useState(props.nearby);

//   const handleNearbyChange = (index: number, value: string) => {
//     const newNearby = [...nearby];
//     newNearby[index] = value;
//     setNearby(newNearby);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center p-4 xl:max-w-2xl w-full">
//       <div className="flex justify-start flex-wrap items-start w-full h-full object-fit">
//         <Image
//           src={props.image ? props.image : "/Apartment/test.jpg"}
//           alt="apartment"
//           width={2000}
//           height={2000}
//           className="object-cover w-full h-full bg-cover object-center"
//         />
//       </div>

//       <div className="flex justify-center flex-row text-sm items-center gap-2 p-2">
//         <p className="text-sm w-14">Nearby: </p>
//         <ul className="flex flex-row flex-wrap gap-2 w-full">
//           {nearby.map((amenity, index) => (
//             <li
//               key={index}
//               className="bg-[#F2F2F2] text-black w-max text-xs flex justify-end rounded-md p-1 items-center"
//             >
//               {isEditMode ? (
//                 <input
//                   type="text"
//                   value={amenity}
//                   onChange={(e) => handleNearbyChange(index, e.target.value)}
//                   className="block w-full px-2 py-1 border rounded"
//                 />
//               ) : (
//                 amenity
//               )}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default ApartmentNearby;
