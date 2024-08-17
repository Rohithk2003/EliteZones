"use client";
import AboutUs from "@/components/AboutUs";
import TrendingApartments from "@/components/Apartment/TrendingApartments";
import Discover from "@/components/Discover";
import FilterComponent from "@/components/Filter/FilterComponent";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Image from "next/image";
export default function Home() {
  return (
    <div className="flex flex-col gap-2 justify-center items-center">
      <FilterComponent />
      <Hero />
      <AboutUs />
      <Discover />
      <Stats />
      <TrendingApartments />
    </div>
  );
}
