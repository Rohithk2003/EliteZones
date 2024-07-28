import { FC, useState } from 'react';
import { apartment } from "@/types/types";
import Image from "next/image";

interface ApartmentNearbyProps {
  props: apartment;
}

const ApartmentNearby: FC<ApartmentNearbyProps> = ({ props }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [nearby, setNearby] = useState(props.nearby);
  const [image, setImage] = useState(props.image || "/Apartment/test.jpg");

  const handleNearbyChange = (index: number, value: string) => {
    const newNearby = [...nearby];
    newNearby[index] = value;
    setNearby(newNearby);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 xl:max-w-2xl w-full">
      <div className="flex justify-end w-full">
        <button
          onClick={() => setIsEditMode(!isEditMode)}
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
              onChange={handleImageChange}
              className="block w-full px-2 py-1 border rounded mb-2"
            />
            <img
              src={image}
              alt="apartment"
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
          {nearby.map((amenity, index) => (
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
      </div>
    </div>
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
