"use client";
import AboutUs from "@/components/AboutUs";
import TrendingApartments from "@/components/Apartment/TrendingApartments";
import Discover from "@/components/Discover";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Image from "next/image";
export default function Home() {
  return (
    <div className="flex flex-col gap-2 justify-center items-center">
      <Hero />
      <AboutUs />
      <Discover />
      <Stats />
      <TrendingApartments />
      <Image
        src="/HomePage/nightcityview.jpg"
        alt="Picture of the author"
        width={5000}
        height={5000}
        className="w-full h-full p-10 flex justify-center items-center"
      />
    </div>
  );
}
