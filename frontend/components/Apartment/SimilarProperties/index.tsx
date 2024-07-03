import React from "react";
import ApartmentCard from "@/components/Apartment/ApartmentCard";
import { Source_Sans_3 } from "next/font/google";

const source = Source_Sans_3({
  weight: "500",
  subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
  weight: "400",
  subsets: ["latin"],
});

const apartments = [
  {
    name: "Green Meadows",
    price: 45000,
    no_of_bedrooms: 2,
    address: "Koramangala, Bangalore",
    no_of_toilets: 2,
    square_feet: 1200,
  },
  {
    name: "Blue Horizon",
    price: 55000,
    no_of_bedrooms: 3,
    address: "Indiranagar, Bangalore",
    no_of_toilets: 3,
    square_feet: 1500,
  },
  {
    name: "Sunset Residences",
    price: 35000,
    no_of_bedrooms: 1,
    address: "Whitefield, Bangalore",
    no_of_toilets: 1,
    square_feet: 900,
  },
  {
    name: "Orchid Apartments",
    price: 48000,
    no_of_bedrooms: 2,
    address: "HSR Layout, Bangalore",
    no_of_toilets: 2,
    square_feet: 1300,
  },
  {
    name: "Lakeview Towers",
    price: 60000,
    no_of_bedrooms: 3,
    address: "Bellandur, Bangalore",
    no_of_toilets: 3,
    square_feet: 1600,
  },
  {
    name: "Sunrise Heights",
    price: 37000,
    no_of_bedrooms: 2,
    address: "BTM Layout, Bangalore",
    no_of_toilets: 2,
    square_feet: 1100,
  },
  {
    name: "Maple Woods",
    price: 42000,
    no_of_bedrooms: 2,
    address: "Marathahalli, Bangalore",
    no_of_toilets: 2,
    square_feet: 1250,
  },
  {
    name: "Silver Sands",
    price: 58000,
    no_of_bedrooms: 3,
    address: "Sarjapur Road, Bangalore",
    no_of_toilets: 3,
    square_feet: 1550,
  },
  {
    name: "Emerald Heights",
    price: 52000,
    no_of_bedrooms: 2,
    address: "JP Nagar, Bangalore",
    no_of_toilets: 2,
    square_feet: 1350,
  },
  {
    name: "Golden Vista",
    price: 39000,
    no_of_bedrooms: 2,
    address: "Jayanagar, Bangalore",
    no_of_toilets: 2,
    square_feet: 1150,
  },
  {
    name: "Pearl Residency",
    price: 56000,
    no_of_bedrooms: 3,
    address: "Hebbal, Bangalore",
    no_of_toilets: 3,
    square_feet: 1480,
  },
  {
    name: "Crystal Gardens",
    price: 47000,
    no_of_bedrooms: 2,
    address: "Electronic City, Bangalore",
    no_of_toilets: 2,
    square_feet: 1280,
  },
  {
    name: "Ruby Towers",
    price: 45000,
    no_of_bedrooms: 2,
    address: "Yeshwanthpur, Bangalore",
    no_of_toilets: 2,
    square_feet: 1220,
  },
  {
    name: "Opal Residency",
    price: 51000,
    no_of_bedrooms: 3,
    address: "Richmond Town, Bangalore",
    no_of_toilets: 3,
    square_feet: 1400,
  },
  {
    name: "Amber Court",
    price: 48000,
    no_of_bedrooms: 2,
    address: "Malleswaram, Bangalore",
    no_of_toilets: 2,
    square_feet: 1270,
  },
  {
    name: "Ivory Towers",
    price: 53000,
    no_of_bedrooms: 3,
    address: "Kalyan Nagar, Bangalore",
    no_of_toilets: 3,
    square_feet: 1520,
  },
  {
    name: "Sapphire Heights",
    price: 61000,
    no_of_bedrooms: 3,
    address: "Ulsoor, Bangalore",
    no_of_toilets: 3,
    square_feet: 1650,
  },
  {
    name: "Coral Apartments",
    price: 44000,
    no_of_bedrooms: 2,
    address: "Hennur, Bangalore",
    no_of_toilets: 2,
    square_feet: 1240,
  },
  {
    name: "Diamond Residency",
    price: 57000,
    no_of_bedrooms: 3,
    address: "Banashankari, Bangalore",
    no_of_toilets: 3,
    square_feet: 1500,
  },
  {
    name: "Turquoise Terrace",
    price: 62000,
    no_of_bedrooms: 4,
    address: "RMV Extension, Bangalore",
    no_of_toilets: 4,
    square_feet: 1750,
  },
  {
    name: "Diamond Residency",
    price: 57000,
    no_of_bedrooms: 3,
    address: "Banashankari, Bangalore",
    no_of_toilets: 3,
    square_feet: 1500,
  },
];

export default function SimilarProperties() {
  return (
    <div className={`w-full min-h-72 p-4 border shadow-xl bg-white `}>
      <div
        className={`w-full h-16 font-sans flex justify-start ${source.className}`}
      >
        <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
          Amenities
        </p>
      </div>
      <div
        className={`flex flex-col justify-center items-center gap-2 ${source.className}`}
      >
        {apartments.map((apartment, index) => {
          return (
            <>{index <= 1 && <ApartmentCard key={index} {...apartment} />}</>
          );
        })}
      </div>
      <div className={"w-full h-16 mt-5 flex justify-center items-center"}>
        <div
          className={
            "w-full bg-[#009587] h-10  text-white flex justify-center items-center"
          }
        >
          More 3 BHK Properties for rent in Sahakar Nagar
        </div>
      </div>
    </div>
  );
}
