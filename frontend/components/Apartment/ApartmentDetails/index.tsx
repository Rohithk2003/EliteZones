import { Source_Sans_3 } from "next/font/google";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});

export default function ApartmentDetails({
	details,
}: {
	details: {
		text: string;
		type: string;
	}[];
}) {
	return (
		<div className="w-full min-h-20 flex justify-center items-center lg:p-5 p-0">
			<div className="bg-white lg:w-[80%] w-full min-h-16 border font-source grid lg:grid-cols-6 grid-cols-4 items-center justify-center place-items-center shadow-xl">
				{details &&
					details.map((detail, index) => {
						return (
							<div
								key={index}
								className={`${index < details.length - 1 ? "border-r" : ""} ${index == 0 ? "lg:col-span-3 col-span-1" : "col-span-1"} ${source.className} w-full  flex lg:p-3 lg:pt-2  items-center justify-center`}
							>
								<div
									className={
										"flex flex-col justify-center text-wrap whitespace-break-spaces items-center"
									}
								>
									<p>{detail.text}</p>
									<p className="text-gray-500">{detail.type}</p>
								</div>
							</div>
						);
					})}
			</div>
		</div>
	);
}
