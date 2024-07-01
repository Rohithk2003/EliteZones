"use client";
import ApartmentListing from "@/components/Apartment/ApartmentListing";
import Path from "@/components/Query/Path";
import QueryFilter from "@/components/Query/QueryFilter/page";
import QueryResultsHeading from "@/components/Query/QueryResult";

const Apartment_list = () => {
  return (
    <div className="flex flex-col gap-2 justify-center items-center">
      <Path />
      <QueryResultsHeading />
      <QueryFilter />
      <ApartmentListing />
    </div>
  )
}

export default Apartment_list