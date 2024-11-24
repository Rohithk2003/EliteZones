"use client";
import { useInView } from "react-intersection-observer";
import ApartmentListing from "@/components/Apartment/ApartmentListing";
import QueryFilter from "@/components/Query/QueryFilter/page";
import QueryResultsHeading from "@/components/Query/QueryResult";
import useSWR from "swr";
import { allApartment, apartmentApi, backendUrl } from "@/constants/urls";
import { fetcher } from "@/constants/modules";
import Spinner from "@/components/Loaders";
import { apartment } from "@/types/types";
import { NoDataFound } from "@/components/component/no-data-found";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import FilterComponent from "@/components/Filter/FilterComponent";
import ApartmentsComponents from "@/components/ApartmentsComponents";
import ApartmentPageDisplay from "@/components/ApartmentsPageDisplay";

interface apartmentQueryResults {
  count: number;
  total_pages: number;
  current_page: number;
  apartments_on_current_page: number;
  results: apartment[];
}

const Apartment_list = () => {
  const { ref: filterRef, inView: filterInView } = useInView({
    threshold: 0,
    triggerOnce: true,
  });
  return (
    <>
      <ApartmentsComponents filterRef={filterRef} filterInView={filterInView} />
      <ApartmentPageDisplay />
    </>
  );
};

export default Apartment_list;
