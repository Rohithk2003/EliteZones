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
    <div className="w-full min-h-20 flex justify-center items-center p-5">
      <div className="bg-white lg:w-[80%] w-full h-16 border font-source grid grid-cols-6 items-center justify-center place-items-center shadow-xl">
        {details.map((detail, index) => {
          return (
            <div
              key={index}
              className={`${index < details.length - 1 ? "border-r" : ""} ${index == 0 ? "col-span-3" : "col-span-1"} ${source.className} w-full  flex p-3 pt-2  items-center justify-center`}
            >
              <div className={"flex flex-col justify-center items-center"}>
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
