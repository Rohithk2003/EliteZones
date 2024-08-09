"use client";

import { FC, useState } from "react";
import { apartment } from "@/types/types";
import Image from "next/image";
import api from "@/app/api";
import OverlayLoading from "@/components/OverlayLoading";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import PopupImageModel from "@/components/ImageModel";
import EditmageModel from "@/components/EditImageModel";
import { MdEdit, MdDelete } from "react-icons/md";
import { toast } from "react-toastify";

interface ApartmentNearbyProps {
  props: apartment;
  is_admin: boolean;
}

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 1,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const ApartmentNearby: FC<ApartmentNearbyProps> = ({ props, is_admin }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [isNearbyEditMode, setIsNearbyEditMode] = useState(false);
  const [nearby, setNearby] = useState(props.nearby);
  const [image, setImage] = useState(
    props.images[0]?.image || "/Apartment/test.jpg",
  );
  const [addButtonClicked, setAddButtonClicked] = useState(false);
  const [startLoading, setStartLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [showModel, setShowModel] = useState(false);
  const [confirmAction, setConfirmAction] = useState(() => () => {});
  const [cancelAction, setCancelAction] = useState(() => () => {});
  const [showCarouselEditDiv, setShowCarouselEditDiv] = useState(false);
  const [showNearbyEditDiv, setShowNearbyEditDiv] = useState(false);

  const handleNearbyChange = (index: number, value: string) => {
    const newNearby = [...(nearby ? nearby : [])];
    newNearby[index] = value;
    setNearby(newNearby);
  };

  const handleAddNearby = () => {
    setAddButtonClicked(true);
    setNearby([...(nearby ? nearby : []), ""]);
  };

  const handleDeleteNearby = (index: number) => {
    const newNearby = nearby ? [...nearby] : [];
    newNearby.splice(index, 1);
    setNearby(newNearby);
  };

  const handleSave = async () => {
    setAddButtonClicked(false);
    const formData = new FormData();
    if (image && !image.includes("http")) formData.append("image", image);
    if (nearby) formData.append("nearby", JSON.stringify(nearby));
    try {
      const res = await api.patch(`/apartment/update/${props.id}/`, formData);
      toast.success("Changes saved successfully");
      setIsEditMode(false);
      setIsNearbyEditMode(false);
      setStartLoading(false);
    } catch (e) {
      setStartLoading(false);
      toast.error("Failed to save changes");
    }
  };

  return (
    <>
      {startLoading && <OverlayLoading />}
      <PopupImageModel
        showModel={showModel}
        setShowModel={setShowModel}
        confirmAction={confirmAction}
        cancelAction={cancelAction}
        image_url={imageUrl}
      />
      <EditmageModel
        showModel={isEditMode}
        setShowModel={setIsEditMode}
        images={props.images}
        apartment_id={props.id}
      />
      <div className="flex h-max flex-col items-center justify-center p-4 xl:max-w-4xl w-full relative">
        <div
          className="w-full h-96 relative"
          onMouseEnter={() => setShowCarouselEditDiv(true)}
          onMouseLeave={() => setShowCarouselEditDiv(false)}
        >
          <Carousel className="h-full" responsive={responsive}>
            {props.images.map((image, index) => (
              <Image
                src={image.image}
                alt="apartment"
                key={index}
                onClick={() => {
                  setShowModel(true);
                  setConfirmAction(() => () => {});
                  setCancelAction(() => () => {});
                  setImageUrl(image.image);
                }}
                width={500}
                height={500}
                className="object-contain hover:cursor-crosshair w-full h-full object-center"
              />
            ))}
          </Carousel>
          {is_admin && (
            <div
              className={`absolute transition-all ease-in-out duration-300 top-0 left-0 flex justify-center items-center ${
                showCarouselEditDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"
              } w-full h-full`}
            >
              <div className="bg-black opacity-[0.5] absolute z-11 w-full h-full rounded"></div>
              <button
                onClick={() => setIsEditMode(true)}
                className="z-20 hover:cursor-pointer rounded"
              >
                <MdEdit color="white" size={32} />
              </button>
            </div>
          )}
        </div>

        <div
          className="flex justify-start flex-row text-sm items-center gap-2 p-2 relative w-full"
          onMouseEnter={() => setShowNearbyEditDiv(true)}
          onMouseLeave={() => setShowNearbyEditDiv(false)}
        >
          <p className="text-sm w-14">Nearby: </p>
          <ul className="flex flex-row flex-wrap gap-2 w-full">
            {nearby &&
              nearby.map((amenity, index) =>
                index === nearby.length - 1 && addButtonClicked ? (
                  <li
                    key={index}
                    className="bg-[#F2F2F2] text-black w-max text-xs flex justify-end rounded-md p-1 items-center"
                  >
                    {isNearbyEditMode ? (
                      <input
                        type="text"
                        value={amenity}
                        onChange={(e) =>
                          handleNearbyChange(index, e.target.value)
                        }
                        className="block w-full px-2 py-1 border rounded"
                      />
                    ) : (
                      amenity
                    )}
                    {isNearbyEditMode && is_admin && (
                      <MdDelete
                        className="ml-2 cursor-pointer"
                        onClick={() => handleDeleteNearby(index)}
                      />
                    )}
                  </li>
                ) : (
                  <li
                    key={index}
                    className="bg-[#F2F2F2] text-black w-max text-xs flex justify-end rounded-md p-1 items-center"
                  >
                    {isNearbyEditMode ? (
                      <div className="block w-full px-2 py-1  rounded">
                        {amenity}
                      </div>
                    ) : (
                      amenity
                    )}
                    {isNearbyEditMode && is_admin && (
                      <MdDelete
                        className="ml-2 cursor-pointer"
                        onClick={() => handleDeleteNearby(index)}
                      />
                    )}
                  </li>
                ),
              )}
          </ul>
          {isNearbyEditMode && is_admin && (
            <button
              onClick={handleAddNearby}
              className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-700 focus:outline-none"
            >
              Add
            </button>
          )}
          {!isNearbyEditMode && is_admin && (
            <div
              className={`absolute transition-all ease-in-out duration-300 right-0 top-0 flex justify-center items-center ${
                showNearbyEditDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"
              }`}
            >
              <div className="bg-black opacity-[0.5] absolute z-11 w-full h-full rounded-full p-5"></div>
              <button
                onClick={() => setIsNearbyEditMode(true)}
                className="z-20 hover:cursor-pointer"
              >
                <MdEdit color="white" size={32} />
              </button>
            </div>
          )}
        </div>

        {(isEditMode || isNearbyEditMode) && (
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-500 text-white rounded mt-4"
          >
            Save
          </button>
        )}
      </div>
    </>
  );
};

export default ApartmentNearby;

// "use client";

// import { FC, useState } from "react";
// import { apartment } from "@/types/types";
// import Image from "next/image";
// import api from "@/app/api";
// import OverlayLoading from "@/components/OverlayLoading";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import PopupImageModel from "@/components/ImageModel";
// import EditmageModel from "@/components/EditImageModel";
// import { MdEdit } from "react-icons/md";
// import { toast } from "react-toastify";

// interface ApartmentNearbyProps {
// 	props: apartment;
// 	is_admin: boolean;
// }

// const responsive = {
// 	superLargeDesktop: {
// 		breakpoint: { max: 4000, min: 3000 },
// 		items: 1,
// 	},
// 	desktop: {
// 		breakpoint: { max: 3000, min: 1024 },
// 		items: 1,
// 	},
// 	tablet: {
// 		breakpoint: { max: 1024, min: 464 },
// 		items: 1,
// 	},
// 	mobile: {
// 		breakpoint: { max: 464, min: 0 },
// 		items: 1,
// 	},
// };

// const ApartmentNearby: FC<ApartmentNearbyProps> = ({ props, is_admin }) => {
// 	const [isEditMode, setIsEditMode] = useState(false);
// 	const [isNearbyEditMode, setIsNearbyEditMode] = useState(false);
// 	const [nearby, setNearby] = useState(props.nearby);
// 	const [image, setImage] = useState(
// 		props.images[0]?.image || "/Apartment/test.jpg"
// 	);
// 	const [startLoading, setStartLoading] = useState(false);
// 	const [imageUrl, setImageUrl] = useState<string>("");
// 	const [showModel, setShowModel] = useState(false);
// 	const [confirmAction, setConfirmAction] = useState(() => () => {});
// 	const [cancelAction, setCancelAction] = useState(() => () => {});
// 	const [showCarouselEditDiv, setShowCarouselEditDiv] = useState(false);
// 	const [showNearbyEditDiv, setShowNearbyEditDiv] = useState(false);

// 	const handleNearbyChange = (index: number, value: string) => {
// 		const newNearby = [...(nearby ? nearby : [])];
// 		newNearby[index] = value;
// 		setNearby(newNearby);
// 	};

// 	const handleAddNearby = () => {
// 		setNearby([...(nearby ? nearby : []), ""]);
// 	};

// 	const handleSave = async () => {
// 		const formData = new FormData();
// 		if (image && !image.includes("http")) formData.append("image", image);
// 		if (nearby) formData.append("nearby", JSON.stringify(nearby));
// 		try {
// 			const res = await api.patch(`/apartment/update/${props.id}/`, formData);
// 			toast.success("Changes saved successfully");
// 			setIsEditMode(false);
// 			setIsNearbyEditMode(false);
// 			setStartLoading(false);
// 		} catch (e) {
// 			setStartLoading(false);
// 			toast.error("Failed to save changes");
// 		}
// 	};

// 	return (
// 		<>
// 			{startLoading && <OverlayLoading />}
// 			<PopupImageModel
// 				showModel={showModel}
// 				setShowModel={setShowModel}
// 				confirmAction={confirmAction}
// 				cancelAction={cancelAction}
// 				image_url={imageUrl}
// 			/>
// 			<EditmageModel
// 				showModel={isEditMode}
// 				setShowModel={setIsEditMode}
// 				images={props.images}
// 				apartment_id={props.id}
// 			/>
// 			<div className="flex h-max flex-col items-center justify-center p-4 xl:max-w-2xl w-full relative">
// 				<div
// 					className="w-full h-96 relative"
// 					onMouseEnter={() => setShowCarouselEditDiv(true)}
// 					onMouseLeave={() => setShowCarouselEditDiv(false)}
// 				>
// 					<Carousel
// 						className="h-full"
// 						responsive={responsive}
// 					>
// 						{props.images.map((image, index) => (
// 							<Image
// 								src={image.image}
// 								alt="apartment"
// 								key={index}
// 								onClick={() => {
// 									setShowModel(true);
// 									setConfirmAction(() => () => {});
// 									setCancelAction(() => () => {});
// 									setImageUrl(image.image);
// 								}}
// 								width={500}
// 								height={500}
// 								className="object-contain hover:cursor-crosshair w-full h-full object-center"
// 							/>
// 						))}
// 					</Carousel>
// 					{is_admin && (
// 						<div
// 							className={`absolute transition-all ease-in-out duration-300 top-0 left-0 flex justify-center items-center ${
// 								showCarouselEditDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"
// 							} w-full h-full`}
// 						>
// 							<div className="bg-black opacity-[0.5] absolute z-11 w-full h-full rounded"></div>
// 							<button
// 								onClick={() => setIsEditMode(true)}
// 								className="z-20 hover:cursor-pointer rounded"
// 							>
// 								<MdEdit
// 									color="white"
// 									size={32}
// 								/>
// 							</button>
// 						</div>
// 					)}
// 				</div>

// 				<div
// 					className="flex justify-start flex-row text-sm items-center gap-2 p-2 relative w-full"
// 					onMouseEnter={() => setShowNearbyEditDiv(true)}
// 					onMouseLeave={() => setShowNearbyEditDiv(false)}
// 				>
// 					<p className="text-sm w-14">Nearby: </p>
// 					<ul className="flex flex-row flex-wrap gap-2 w-full">
// 						{nearby &&
// 							nearby.map((amenity, index) => (
// 								<li
// 									key={index}
// 									className="bg-[#F2F2F2] text-black w-max text-xs flex justify-end rounded-md p-1 items-center"
// 								>
// 									{isNearbyEditMode ? (
// 										<input
// 											type="text"
// 											value={amenity}
// 											onChange={(e) =>
// 												handleNearbyChange(index, e.target.value)
// 											}
// 											className="block w-full px-2 py-1 border rounded"
// 										/>
// 									) : (
// 										amenity
// 									)}
// 								</li>
// 							))}
// 					</ul>
// 					{isNearbyEditMode && is_admin && (
// 						<button
// 							onClick={handleAddNearby}
// 							className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-700 focus:outline-none"
// 						>
// 							Add
// 						</button>
// 					)}
// 					{!isNearbyEditMode && is_admin && (
// 						<div
// 							className={`absolute transition-all ease-in-out duration-300 right-0 top-0 flex justify-center items-center ${
// 								showNearbyEditDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"
// 							}`}
// 						>
// 							<div className="bg-black opacity-[0.5] absolute z-11 w-full h-full rounded-full p-5"></div>
// 							<button
// 								onClick={() => setIsNearbyEditMode(true)}
// 								className="z-20 hover:cursor-pointer"
// 							>
// 								<MdEdit
// 									color="white"
// 									size={32}
// 								/>
// 							</button>
// 						</div>
// 					)}
// 				</div>

// 				{(isEditMode || isNearbyEditMode) && (
// 					<button
// 						onClick={handleSave}
// 						className="px-4 py-2 bg-blue-500 text-white rounded mt-4"
// 					>
// 						Save
// 					</button>
// 				)}
// 			</div>
// 		</>
// 	);
// };

// export default ApartmentNearby;

// "use client";//single hover buttton

// import { FC, useState } from "react";
// import { apartment } from "@/types/types";
// import Image from "next/image";
// import api from "@/app/api";
// import OverlayLoading from "@/components/OverlayLoading";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import PopupImageModel from "@/components/ImageModel";
// import EditmageModel from "@/components/EditImageModel";
// import { MdEdit } from "react-icons/md";

// interface ApartmentNearbyProps {
//   props: apartment;
// }

// const responsive = {
//   superLargeDesktop: {
//     breakpoint: { max: 4000, min: 3000 },
//     items: 1,
//   },
//   desktop: {
//     breakpoint: { max: 3000, min: 1024 },
//     items: 1,
//   },
//   tablet: {
//     breakpoint: { max: 1024, min: 464 },
//     items: 1,
//   },
//   mobile: {
//     breakpoint: { max: 464, min: 0 },
//     items: 1,
//   },
// };

// const ApartmentNearby: FC<ApartmentNearbyProps> = ({ props }) => {
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [nearby, setNearby] = useState(props.nearby);
//   const [image, setImage] = useState(
//     props.images[0]?.image || "/Apartment/test.jpg"
//   );
//   const [startLoading, setStartLoading] = useState(false);
//   const [imageUrl, setImageUrl] = useState<string>("");
//   const [showModel, setShowModel] = useState(false);
//   const [confirmAction, setConfirmAction] = useState(() => () => {});
//   const [cancelAction, setCancelAction] = useState(() => () => {});
//   const [showEditDiv, setShowEditDiv] = useState(false);

//   const handleNearbyChange = (index: number, value: string) => {
//     const newNearby = [...(nearby ? nearby : [])];
//     newNearby[index] = value;
//     setNearby(newNearby);
//   };

//   const handleAddNearby = () => {
//     setNearby([...(nearby ? nearby : []), ""]);
//   };

//   const handleSave = async () => {
//     const formData = new FormData();
//     if (image && !image.includes("http")) formData.append("image", image);
//     if (nearby) formData.append("nearby", JSON.stringify(nearby));
//     const res = await api.patch(`/apartment/update/${props.id}/`, formData);
//     if (res.status == 200) {
//       setIsEditMode(false);
//       setStartLoading(false);
//     } else {
//       setStartLoading(false);
//       alert("Failed to save changes" + res.data);
//     }
//   };

//   return (
//     <>
//       {startLoading && <OverlayLoading />}
//       <PopupImageModel
//         showModel={showModel}
//         setShowModel={setShowModel}
//         confirmAction={confirmAction}
//         cancelAction={cancelAction}
//         image_url={imageUrl}
//       />
//       <EditmageModel
//         showModel={isEditMode}
//         setShowModel={setIsEditMode}
//         images={props.images}
//       />
//       <div
//         className="flex h-max flex-col items-center justify-center p-4 xl:max-w-2xl w-full relative"
//         onMouseEnter={() => setShowEditDiv(true)}
//         onMouseLeave={() => setShowEditDiv(false)}
//       >
//         <div className="flex justify-start flex-wrap items-start w-full h-max object-fit">
//           <div className="w-full h-96 relative">
//             <Carousel className="h-full" responsive={responsive}>
//               {props.images.map((image, index) => (
//                 <Image
//                   src={image.image}
//                   alt="apartment"
//                   key={index}
//                   onClick={() => {
//                     setShowModel(true);
//                     setConfirmAction(() => () => {});
//                     setCancelAction(() => () => {});
//                     setImageUrl(image.image);
//                   }}
//                   width={500}
//                   height={500}
//                   className="object-contain hover:cursor-crosshair w-full h-full object-center"
//                 />
//               ))}
//             </Carousel>
//           </div>
//         </div>

//         <div className="flex justify-start flex-row text-sm items-center gap-2 p-2">
//           <p className="text-sm w-14">Nearby: </p>
//           <ul className="flex flex-row flex-wrap gap-2 w-full">
//             {nearby &&
//               nearby.map((amenity, index) => (
//                 <li
//                   key={index}
//                   className="bg-[#F2F2F2] text-black w-max text-xs flex justify-end rounded-md p-1 items-center"
//                 >
//                   {isEditMode ? (
//                     <input
//                       type="text"
//                       value={amenity}
//                       onChange={(e) =>
//                         handleNearbyChange(index, e.target.value)
//                       }
//                       className="block w-full px-2 py-1 border rounded"
//                     />
//                   ) : (
//                     amenity
//                   )}
//                 </li>
//               ))}
//           </ul>
//           {isEditMode && (
//             <button
//               onClick={handleAddNearby}
//               className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-700 focus:outline-none"
//             >
//               Add
//             </button>
//           )}
//         </div>

//         {!isEditMode && (
//           <div
//             className={`absolute transition-all ease-in-out duration-300 top-0 left-0 flex justify-center items-center ${
//               showEditDiv ? "opacity-1 z-10" : "opacity-0 z-[-1]"
//             } w-full h-full`}
//           >
//             <div className="bg-black opacity-[0.5] absolute z-11 w-full h-full"></div>
//             <button
//               onClick={() => setIsEditMode(true)}
//               className="z-20 hover:cursor-pointer"
//             >
//               <MdEdit color="white" size={32} />
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default ApartmentNearby;

// "use client";

// import { FC, useState } from "react";
// import { apartment } from "@/types/types";
// import Image from "next/image";
// import api from "@/app/api";
// import OverlayLoading from "@/components/OverlayLoading";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import PopupImageModel from "@/components/ImageModel";
// import EditmageModel from "@/components/EditImageModel";
// interface ApartmentNearbyProps {
// 	props: apartment;
// }
// const responsive = {
// 	superLargeDesktop: {
// 		breakpoint: { max: 4000, min: 3000 },
// 		items: 1,
// 	},
// 	desktop: {
// 		breakpoint: { max: 3000, min: 1024 },
// 		items: 1,
// 	},
// 	tablet: {
// 		breakpoint: { max: 1024, min: 464 },
// 		items: 1,
// 	},
// 	mobile: {
// 		breakpoint: { max: 464, min: 0 },
// 		items: 1,
// 	},
// };

// const ApartmentNearby: FC<ApartmentNearbyProps> = ({ props }) => {
// 	const [isEditMode, setIsEditMode] = useState(false);
// 	const [nearby, setNearby] = useState(props.nearby);
// 	const [image, setImage] = useState(
// 		props.images[0]?.image || "/Apartment/test.jpg"
// 	);
// 	const [startLoading, setStartLoading] = useState(false);
// 	const [imageUrl, setImageUrl] = useState<string>("");
// 	const [showModel, setShowModel] = useState(false);
// 	const [confirmAction, setConfirmAction] = useState(() => () => {});
// 	const [cancelAction, setCancelAction] = useState(() => () => {});
// 	const [showModel2, setShowModel2] = useState(false);
// 	const [confirmAction2, setConfirmAction2] = useState(() => () => {});
// 	const [cancelAction2, setCancelAction2] = useState(() => () => {});
// 	const handleNearbyChange = (index: number, value: string) => {
// 		const newNearby = [...(nearby ? nearby : [])];
// 		newNearby[index] = value;
// 		setNearby(newNearby);
// 	};

// 	const handleAddNearby = () => {
// 		setNearby([...(nearby ? nearby : []), ""]);
// 	};

// 	const handleSave = async () => {
// 		const formData = new FormData();
// 		if (image && !image.includes("http")) formData.append("image", image);
// 		if (nearby) formData.append("nearby", JSON.stringify(nearby));
// 		const res = await api.patch(`/apartment/update/${props.id}/`, formData);
// 		if (res.status == 200) {
// 			setIsEditMode(false);
// 			setStartLoading(false);
// 		} else {
// 			setStartLoading(false);
// 			alert("Failed to save changes" + res.data);
// 		}
// 	};

// 	return (
// 		<>
// 			{startLoading && <OverlayLoading />}
// 			<PopupImageModel
// 				showModel={showModel}
// 				setShowModel={setShowModel}
// 				confirmAction={confirmAction}
// 				cancelAction={cancelAction}
// 				image_url={imageUrl}
// 			/>
// 			<EditmageModel
// 				showModel={isEditMode}
// 				setShowModel={setIsEditMode}
// 				images={props.images}
// 			/>
// 			<div className="flex h-max flex-col items-center justify-center p-4 xl:max-w-2xl w-full">
// 				<div className="flex justify-end  w-full">
// 					<button
// 						onClick={() => {
// 							if (isEditMode) {
// 								setStartLoading(true);
// 								handleSave();
// 								return;
// 							}
// 							setIsEditMode(!isEditMode);
// 						}}
// 						className="px-4 py-2 bg-main  text-white rounded focus:outline-none"
// 					>
// 						{isEditMode ? "Save" : "Edit"}
// 					</button>
// 				</div>
// 				<div className="flex justify-start flex-wrap items-start w-full h-max object-fit">
// 					<div className="w-full h-96">
// 						<Carousel
// 							className="h-full"
// 							responsive={responsive}
// 						>
// 							{props.images.map((image, index) => (
// 								<Image
// 									src={image.image}
// 									alt="apartment"
// 									key={index}
// 									onClick={() => {
// 										setShowModel(true);
// 										setConfirmAction(() => () => {});
// 										setCancelAction(() => () => {});
// 										setImageUrl(image.image);
// 									}}
// 									width={500}
// 									height={500}
// 									className="object-contain hover:cursor-crosshair  w-full h-full object-center"
// 								/>
// 							))}
// 						</Carousel>
// 					</div>
// 				</div>

// 				<div className="flex justify-start flex-row text-sm items-center gap-2 p-2">
// 					<p className="text-sm w-14">Nearby: </p>
// 					<ul className="flex flex-row flex-wrap gap-2 w-full">
// 						{nearby &&
// 							nearby.map((amenity, index) => (
// 								<li
// 									key={index}
// 									className="bg-[#F2F2F2] text-black w-max text-xs flex justify-end rounded-md p-1 items-center"
// 								>
// 									{isEditMode ? (
// 										<input
// 											type="text"
// 											value={amenity}
// 											onChange={(e) =>
// 												handleNearbyChange(index, e.target.value)
// 											}
// 											className="block w-full px-2 py-1 border rounded"
// 										/>
// 									) : (
// 										amenity
// 									)}
// 								</li>
// 							))}
// 					</ul>
// 					{isEditMode && (
// 						<button
// 							onClick={handleAddNearby}
// 							className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-700 focus:outline-none"
// 						>
// 							Add
// 						</button>
// 					)}
// 				</div>
// 			</div>
// 		</>
// 	);
// };

// export default ApartmentNearby;
