import Image from "next/image";
import image from "@/public/Apartment/image.svg";
import { IoBedOutline } from "react-icons/io5";
import { PiBathtub } from "react-icons/pi";
import { apartment } from "@/types/types";

export default function ApartmentCard({
  name,
  cost,
  no_of_bedrooms,
  no_of_toilets,
  location,
  square_feet,
}: apartment) {
  return (
    <div className="max-w-xl hover:scale-105 transition-all ease-in-out duration-300 min-h-44 shadow-md font-inter border grid grid-cols-2 place-items-center">
      <div className="h-full w-full object-contain object-center">
        <Image
          src={"/Apartment/card.png"}
          alt="card"
          width={600}
          height={400}
          className="w-full h-full object-center object-cover"
        />
      </div>
      <div className="w-full h-full flex flex-col gap-3 p-2 pt-4">
        <p className="text-xl ">{name}</p>
        <p className="text-sm text-gray-500">INR ₹ {cost}</p>
        <p className="text-black text-sm">{location}</p>
        <ul className="flex  text-sm flex-row flex-wrap gap-3">
          <li className="flex flex-row gap-1 justify-center items-center text-gray-500">
            <IoBedOutline />
            <span>{no_of_bedrooms}</span>
          </li>
          <li className="flex flex-row gap-1 justify-center items-center text-gray-500">
            <PiBathtub />
            <span>{no_of_toilets}</span>
          </li>
          <li className="flex flex-row gap-1 justify-center items-center text-gray-500">
            <Image src={image} alt="card" />
            <span>{square_feet} sq.ft</span>
          </li>
        </ul>
        <div className="text-sm text-gray-500">Apartment</div>
      </div>
    </div>
  );
}
