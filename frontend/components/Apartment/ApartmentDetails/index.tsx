import { apartment } from "@/types/types";
import { Source_Sans_3 } from "next/font/google";
import { FC } from "react";

const source = Source_Sans_3({
	weight: "500",
	subsets: ["latin"],
});
function formatIndianNumber(number: number | null) {
	if (!number) {
		return;
	}
	let numStr = number.toString();
	let [integerPart, fractionalPart] = numStr.split(".");
	let lastThreeDigits = integerPart.slice(-3);
	let otherDigits = integerPart.slice(0, -3);
	if (otherDigits.length > 0) {
		otherDigits = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
		integerPart = otherDigits + "," + lastThreeDigits;
	} else {
		integerPart = lastThreeDigits;
	}
	return fractionalPart ? integerPart + "." + fractionalPart : integerPart;
}

interface ApartmentDetailsProps {
	details: apartment;
	isEditMode: boolean;
  }
  const ApartmentDetails: FC<ApartmentDetailsProps> = ({ details, isEditMode }) => {
	const data = [
		{
			text: details.inside,
			type: "inside",
		},
		{
			text:  formatIndianNumber(details.deposit),
			type: "Deposit",
		},
		{
			text: formatIndianNumber(details.square_feet),
			type: "Sq.Ft",
		},
		{
			text: formatIndianNumber(details.per_month) + "/M",
			type: "Non-negotiable",
		},
	];
	return (
		<div className="w-full min-h-20 flex justify-center items-center lg:p-5 p-0">
		<div className="bg-white lg:w-[80%] w-full min-h-16 border font-source grid lg:grid-cols-6 grid-cols-4 items-center justify-center place-items-center shadow-xl">
		  {data &&
			data.map((detail, index) => (
			  <div
				key={index}
				className={`${index < data.length - 1 ? "border-r" : ""} ${index == 0 ? "lg:col-span-3 col-span-1" : "col-span-1"} ${source.className} w-full flex lg:p-3 lg:pt-2 items-center justify-center`}
			  >
				<div className="flex flex-col justify-center text-wrap whitespace-break-spaces items-center">
				  {isEditMode ? (
					<input
					  type="text"
					  value={detail.value}
					  onChange={(e) => detail.setValue(e.target.value)}
					  className="block w-full px-3 py-2 border rounded"
					/>
				  ) : (
					<p>{detail.text}</p>
				  )}
				  <p className="text-gray-500">{detail.type}</p>
				</div>
			  </div>
			))}
		</div>
	  </div>
	);
}
