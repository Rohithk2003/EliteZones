"use client";
import AboutUs from "@/components/AboutUs";
import TrendingApartments from "@/components/Apartment/TrendingApartments";
import Discover from "@/components/Discover";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";

export default function Home() {
	// const { username, is_payment_done } = useAppSelector(
	//   (state) => state.authReducer.value.username,
	// );
	return (
		<div
			onClick={(e) => {
				let element = e.target as HTMLElement;
				let el = document.getElementsByClassName("dropdown")[0];
				if (el.classList.contains("opacity-1")) {
					if (!e.currentTarget.classList.contains("dropdown")) {
						el.classList.remove("opacity-1");
						el.classList.add("opacity-0");
					}
				}
			}}
			className="flex flex-col gap-2 justify-center items-center"
		>
			<Hero />
			<AboutUs />
			<Discover />
			<Stats />
			<TrendingApartments />
		</div>
	);
}
