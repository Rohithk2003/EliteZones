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

interface apartmentQueryResults {
  count: number;
  total_pages: number;
  current_page: number;
  apartments_on_current_page: number;
  results: apartment[];
}

const Apartment_list = () => {
  const [filteredData, setFilteredData] = useState<apartment[] | null>(null);
  const searchParams = useSearchParams();
  const [currentPageNumber, setCurrentPageNumber] = useState(1);
  const [totalSearchResults, setTotalSearchResults] = useState(0);
  const pathname = usePathname();
  const { replace } = useRouter();
  const [lastPage, setLastPage] = useState(0);

  const { ref: filterRef, inView: filterInView } = useInView({
    threshold: 0,
    triggerOnce: true,
  });
  const { ref: resultsRef, inView: resultsInView } = useInView({
    threshold: 0,
    triggerOnce: true,
  });
  const { ref: listingRef, inView: listingInView } = useInView({
    threshold: 0,
    triggerOnce: true,
  });

  const buildQuery = () => {
    let query = `${backendUrl}${apartmentApi}${allApartment}?page=${currentPageNumber}`;
    if (searchParams.get("search")) {
      query += `&search=${searchParams.get("search")}`;
    }
    if (searchParams.get("bed")) {
      query += `&bed=${searchParams.get("bed")}`;
    }
    if (searchParams.get("cost_min")) {
      query += `&cost_min=${searchParams.get("cost_min")}`;
    }
    if (searchParams.get("cost_max")) {
      query += `&cost_max=${searchParams.get("cost_max")}`;
    }
    if (searchParams.get("city")) {
      query += `&city=${searchParams.get("city")}`;
    }
    if (searchParams.get("property_type")) {
      query += `&property_type=${searchParams.get("property_type")}`;
    }
    if (searchParams.get("price_range")) {
      query += `&price_range=${searchParams.get("price_range")}`;
    }
    return query;
  };

  const { data, error, isLoading, isValidating, mutate } = useSWR(
    buildQuery,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    },
  );

  const goToNextPage = () => {
    if (currentPageNumber < lastPage) {
      setCurrentPageNumber(currentPageNumber + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPageNumber > 1) {
      setCurrentPageNumber(currentPageNumber - 1);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    params.set("page", currentPageNumber.toString());
    replace(`${pathname}?${params.toString()}`);
  }, [currentPageNumber]);

  useEffect(() => {
    if (data && !error) {
      setLastPage(data.total_pages);
      setTotalSearchResults(data.count);
      setFilteredData(data.results);
    }
  }, [data, searchParams]);

  if (error)
    return (
      <div className="flex w-full flex-row gap-3 h-screen justify-center items-center">
        <NoDataFound mutate={mutate} />
      </div>
    );

  if (isLoading || isValidating)
    return (
      <div className="flex w-full flex-row gap-3 h-screen justify-center items-center">
        <Spinner />
        {isLoading ? "Loading" : "Refreshing"}
      </div>
    );

  return (
    <>
      <div
        ref={filterRef}
        className={`transition-opacity duration-700 ${filterInView ? "opacity-100" : "opacity-0"}`}
      >
        <FilterComponent />
      </div>
      <div className="flex flex-col gap-2 justify-center items-center">
        <div
          ref={resultsRef}
          className={`transition-opacity duration-700 ${resultsInView ? "opacity-100" : "opacity-0"}`}
        >
          <QueryResultsHeading location={searchParams.get("search")} />
          <QueryFilter
            no_of_results_page={filteredData?.length}
            total_results={totalSearchResults}
          />
        </div>
        <div
          ref={listingRef}
          className={`transition-opacity duration-700 ${listingInView ? "opacity-100" : "opacity-0"}`}
        >
          {filteredData && <ApartmentListing apartments={filteredData} />}
        </div>
        <div className="w-full p-5 flex justify-center gap-3 items-center">
          <button
            onClick={goToPrevPage}
            disabled={currentPageNumber === 1}
            className={`border hover:bg-main transition-all duration-300 ${currentPageNumber === 1 ? "bg-main text-white" : "bg-transparent text-black"} ease-in-out hover:text-white border-gray-500 text-sm font-inter rounded-md min-w-20 w-32 h-10 p-3 flex items-center justify-center`}
          >
            Previous Page
          </button>
          <button
            onClick={goToNextPage}
            disabled={currentPageNumber === lastPage}
            className={`border hover:bg-main ${currentPageNumber === lastPage ? "bg-main text-white" : "bg-transparent text-black"} transition-all duration-300 ease-in-out hover:text-white border-gray-500 text-sm font-inter rounded-md min-w-20 w-32 h-10 p-3 flex items-center justify-center`}
          >
            Next Page
          </button>
        </div>
      </div>
    </>
  );
};

export default Apartment_list;
