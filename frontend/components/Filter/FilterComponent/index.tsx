"use client";
import { useDebouncedCallback } from "use-debounce";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SidebarFilters } from "@/components/sidebar-filters";
import { useEffect, useState } from "react";
import { MdClear } from "react-icons/md";
import FilterItem from "../FilterItem";
import { CiMap, CiSearch } from "react-icons/ci";
import { LuSettings2 } from "react-icons/lu";
import { websiteUrl } from "@/constants/urls";

const filterProps = [
  // {
  //   name: "Type",
  //   path: "type",
  //   values: ["Buy", "Sell"],
  // },
  {
    name: "City",
    path: "city",
    values: ["Bangalore", "Mumbai", "Kochi"],
  },
  // {
  //   name: "Property type",
  //   path: "property_type",
  //   values: ["Apartment", "House", "Individual"],
  // },
  {
    name: "Price",
    path: "price_range",
    values: ["Low to High", "High to Low"],
  },
  {
    name: "Min Price",
    path: "cost_min",
    values: ["20,000", "50,000", "1,00,000", "2,00,000", "5,00,000"],
  },
  {
    name: "Max Price",
    path: "cost_max",
    values: ["1,00,000", "2,00,000", "5,00,000", "10,00,000", "20,00,000"],
  },
  {
    name: "Bed",
    path: "bed",
    values: ["1", "2", "3", "4"],
  },
];

export default function FilterComponent() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [showFilterSidebar, setShowFilterSidebar] = useState(false);
  const { replace } = useRouter();
  const params = new URLSearchParams(searchParams);
  const [filtersApplied, setFiltersApplied] = useState(false);
  const [resetFilters, setResetFilters] = useState(false);

  const handleSearch = useDebouncedCallback((term: string) => {
    if (term) {
      params.set("search", term);
    } else {
      params.delete("search");
    }
    if (pathname !== "/") {
      replace(`${pathname}?${params.toString()}`);
    } else {
      replace(`/apartment?${params.toString()}`);
    }
  }, 200);

  const clearFilters = () => {
    params.forEach((value, key) => {
      params.delete(key);
    });
    if (pathname !== "/") {
      replace(`${pathname}`);
    } else {
      replace(`${websiteUrl}/apartment/`);
    }
    setResetFilters((prev) => !prev);
  };

  useEffect(() => {
    const hasFilters = Array.from(params.keys()).some((key) => key !== "page");
    setFiltersApplied(hasFilters);
  }, [params]);
  useEffect(() => {
    if (pathname === "/" && filtersApplied) {
      replace(`/apartment?${params.toString()}`);
    }
  }, [filtersApplied]);

  return (
    <div className="w-full flex flex-wrap border-t  md:p-5 py-2 px-1 flex-row md:gap-4 gap-0 items-center md:justify-center justify-end">
      {filterProps.map((filterVal, index) => {
        return (
          <div key={index} className="flex flex-row md:gap-4 w-full md:w-auto">
            <FilterItem index={index} filter={filterVal} reset={resetFilters} />
            {index == 2 && (
              <div className="relative w-full">
                <input
                  onChange={(e) => {
                    handleSearch(e.target.value);
                  }}
                  defaultValue={searchParams.get("search")?.toString()}
                  className="border pl-10 border-gray-400 z-9 placeholder:text-gray-300 p-2 rounded-md w-full md:w-96"
                  placeholder="Country, State, City, Postal code"
                />
                <CiSearch className="absolute z-10 top-3 left-2" size={20} />
              </div>
            )}
          </div>
        );
      })}
      <div
        onClick={() => {
          setShowFilterSidebar(!showFilterSidebar);
        }}
        className=" w-28 font-inter test text-sm h-10  md:hidden  border md:mt-0 mt-4 hover:bg-main hover:text-white border-gray-400 md:rounded-full p-4 text-center items-center flex justify-center"
      >
        <LuSettings2 />
        {showFilterSidebar ? "Hide Filters" : "Show Filters"}
      </div>
      {filtersApplied && (
        <div
          onClick={clearFilters}
          className="max-w-44 font-inter test gap-2 h-10 border md:mt-0 mt-4 hover:bg-main hover:text-white border-gray-400 rounded-full p-4 text-center items-center flex justify-center"
        >
          <MdClear />
          Clear Filters
        </div>
      )}
      {/* <div className="max-w-44  font-inter test gap-2 h-10  hover:bg-main hover:text-white border-gray-400 rounded-full p-4 text-center items-center md:flex hidden justify-center">
        <CiMap />
        Map
      </div> */}
      <div
        className={`z-50 top-0 left-0 max-w-72 pt-2 px-2 md:hidden block  min-h-44 font-inter border-0! fixed shadow-xl border  bg-white ${showFilterSidebar ? "translate-x-0" : "translate-x-[-130%]"} transition-all ease-in-out duration-500`}
      >
        <SidebarFilters />
      </div>
    </div>
  );
}
