import Image from "next/image";

const amneties = [
  "L&T Tech Park",
  "Kirloskar Tech Park",
  "More Megastore",
  "Max Fashion",
  "Amruthahalli Police Station",
];
export default function ApartmentNearby() {
  return (
    <div
      className={"flex flex-col items-center  justify-center p-4  max-w-2xl"}
    >
      <div className={"flex justify-start items-start w-full object-fit "}>
        <Image
          src={"/Apartment/card.png"}
          alt={"apartment"}
          width={200}
          height={200}
          className={"w-full object-cover h-full"}
        />
      </div>
      <div
        className={
          "flex justify-center  flex-row text-sm items-center gap-2 p-2"
        }
      >
        <p className={"text-sm w-max"}>Nearby : </p>
        <ul className={"flex flex-row gap-2 w-max"}>
          {amneties.map((amneties, index) => {
            return (
              <li
                key={index}
                className={
                  "bg-gray-500 text-white  text-xs  flex justify-end rounded-md  p-1 items-center"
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
