"use client";
import { Source_Sans_3 } from "next/font/google";
import { ApartmentOverviewType } from "@/types/types";
import Image from "next/image";
import downIcon from "@/public/Icons/Image.svg";
import React, { useEffect } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";

const source = Source_Sans_3({
  weight: "500",
  subsets: ["latin"],
});
const sourceLight = Source_Sans_3({
  weight: "400",
  subsets: ["latin"],
});

export default function ApartmentDescription({
  description,
}: {
  description: string;
}) {
  const [showViewMore, setShowViewMore] = React.useState(false);
  const [showFullDescription, setShowFullDescription] = React.useState(false);
  useEffect(() => {
    const element = document.querySelector(".description");
    if (element) {
      var isOverflowing = element.scrollHeight > element.clientHeight;
      setShowViewMore(true);
    }
  }, []);
  return (
    <div className={`w-full min-h-72 p-4 border shadow-xl bg-white `}>
      <div
        className={`w-full h-16 font-sans flex justify-start ${source.className}`}
      >
        <p className={"h-8 border-b-2 text-xl border-red-500 px-3"}>
          Description
        </p>
      </div>
      <div
        className={`description overflow-hidden ${showFullDescription ? "h-max" : "h-44"}  text-justify ${sourceLight.className}`}
      >
        {description}
      </div>
      <div
        onClick={() => {
          setShowFullDescription(!showFullDescription);
        }}
        className={`${showViewMore ? "flex" : "hidden"} hover:cursor-pointer  text-red-500  justify-center items-center w-full border-t p-2 `}
      >
        Show {showFullDescription ? "Less" : "More"}{" "}
        {!showFullDescription ? (
          <MdKeyboardArrowDown size={20} />
        ) : (
          <MdKeyboardArrowUp size={20} />
        )}
      </div>
    </div>
  );
}
