import { apartment } from "@/types/types";
import Image from "next/image";

const amneties = [
	"L&T Tech Park",
	"Kirloskar Tech Park",
	"More Megastore",
	"Max Fashion",
	"Amruthahalli Police Station",
];
export default function ApartmentNearby(props: apartment) {
	return (
		<div
			className={
				"flex flex-col items-center  justify-center p-4  xl:max-w-2xl w-full"
			}
		>
			<div
				className={
					"flex justify-start flex-wrap items-start w-full h-full object-fit"
				}
			>
				<Image
					src={props.image ? props.image : "/Apartment/test.jpg"}
					alt={"apartment"}
					width={2000}
					height={2000}
					className={"object-cover w-full h-full  bg-cover object-center"}
				/>
			</div>

			<div
				className={
					"flex justify-center  flex-row text-sm items-center gap-2 p-2"
				}
			>
				<p className={"text-sm w-14"}>Nearby: </p>
				<ul className={"flex flex-row flex-wrap gap-2 w-full"}>
					{props &&
						props.nearby &&
						props.nearby.map((amneties, index) => {
							return (
								<li
									key={index}
									className={
										" bg-[#F2F2F2] text-black w-max text-xs  flex justify-end rounded-md  p-1 items-center"
									}
								>
									{amneties}
								</li>
							);
						})}
				</ul>
			</div>
		</div>
	);
}
