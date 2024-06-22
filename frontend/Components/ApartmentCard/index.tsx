import Image from "next/image";
import card from "@/public/Apartment/card.png";
import image from "@/public/Apartment/image.svg";
import { IoBedOutline } from "react-icons/io5";
import { PiBathtub } from "react-icons/pi";
export default function ApartmentCard({
	name,
	price,
	no_of_bedrooms,
	no_of_toilets,
	address,
	square_feet,
}: {
	name: string;
	price: number;
	no_of_bedrooms: number;
	address: string;
	square_feet: number;
	no_of_toilets: number;
}) {
	return (
		<div className="w-96 h-44 shadow-md font-inter border grid grid-cols-2 place-items-center">
			<div className="w-1/2">
				<Image
					src={card}
					alt="card"
				/>
			</div>
			<div className="flex flex-col gap-5 w-1/2">
				<p className="text-2xl font-bold">{name}</p>
				<p className=" text-card_secondary">INR $ {price}</p>
				<p className="text-black text-2xl">{address}</p>
				<ul>
					<li>
						<IoBedOutline />
						<span>{no_of_bedrooms}</span>
					</li>
					<li>
						<PiBathtub />
						<span>{no_of_toilets}</span>
					</li>
					<li>
						<Image
							src={image}
							alt="card"
						/>
						<span>{square_feet} sq.ft</span>
					</li>
				</ul>
				<div>Apartment</div>
			</div>
		</div>
	);
}
