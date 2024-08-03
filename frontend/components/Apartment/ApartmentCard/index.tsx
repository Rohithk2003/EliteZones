import Image from "next/image";
import image from "@/public/Apartment/image.svg";
import { IoBedOutline } from "react-icons/io5";
import { PiBathtub } from "react-icons/pi";
import { apartment } from "@/types/types";
import Link from "next/link";
import { formatIndianNumber } from "@/lib/helpers";

export default function ApartmentCard({ props }: { props: apartment }) {
	return (
		<a
			href={`/apartment/${props.id.toString()}`}
			className="max-w-screen-2xl lg:max-w-xl hover:shadow-xl transition-all ease-in-out duration-300 w-full sm:min-w-60 xl:w-full"
		>
			<div className="rounded-xl overflow-hidden w-full min-h-56 lg:h-[15rem] h-fit max-h-[500px]  shadow-md font-inter border grid grid-cols-1 xl:grid-cols-2 xl:place-items-center">
				<div className="relative w-full h-1/2 xl:h-full">
					<Image
						src={
							props.images && props.images[0]
								? props.images[0].image
								: "/Apartment/card.png"
						}
						width={500}
						height={500}
						alt="card"
						objectFit="cover"
						className="object-center h-[300px] object-cover "
					/>
				</div>

				<div className="w-full h-1/2 xl:h-full flex flex-col gap-3 p-4 pt-4">
					<p className="text-xl ">{props.name}</p>
					<p className="text-sm text-gray-500">
						INR ₹ {formatIndianNumber(parseInt(props.cost))}
					</p>
					<p className="text-gray-500 text-sm">{props.location}</p>
					<ul className="flex  text-sm flex-row flex-wrap gap-3">
						<li className="flex flex-row gap-1 justify-center items-center text-gray-500">
							<IoBedOutline />
							<span>{props.no_of_bedrooms}</span>
						</li>
						<li className="flex flex-row gap-1 justify-center items-center text-gray-500">
							<PiBathtub />
							<span>{props.no_of_toilets}</span>
						</li>
						<li className="flex flex-row gap-1 justify-center items-center text-gray-500">
							<Image
								src={image}
								alt="card"
							/>
							<span>{props.square_feet} sq.ft</span>
						</li>
					</ul>
					<div className="text-sm text-gray-500">Apartment</div>
				</div>
			</div>
		</a>
	);
}
