"use client";
import AboutUs from "@/components/AboutUs";
import ApartmentListing from "@/components/Apartment/ApartmentListing";
import Hero from "@/components/Hero";
import Path from "@/components/Query/Path";
import QueryFilter from "@/components/Query/QueryFilter/page";
import QueryResultsHeading from "@/components/Query/QueryResult";

export default function Home() {
  // const { username, is_payment_done } = useAppSelector(
  //   (state) => state.authReducer.value.username,
  // );
  return (
    <div className="flex flex-col gap-2 justify-center items-center">
      <Hero/>
      <AboutUs/>
      
    </div>
  );
}
