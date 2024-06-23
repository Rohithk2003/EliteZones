import ApartmentDetails from "@/components/Apartment/ApartmentDetails";
import ApartmentAmneties from "@/components/Apartment/ApartmentAmneties";
import ApartmentFeatures from "@/components/Apartment/ApartmentFeatures";
import { apartmentFeaturesType } from "@/types/types";
import { undefined } from "zod";

const details = [
  {
    text: "SNN",
    type: "inside",
  },
  {
    text: "3,80,000",
    type: "Deposit",
  },
  {
    text: "1,800",
    type: "Sq.Ft",
  },
  {
    text: "38,000/M",
    type: "Non-negotiable",
  },
];
function getCurrentDate() {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const currentDate = new Date();
  const month = months[currentDate.getMonth()];
  const day = currentDate.getDate();
  const year = currentDate.getFullYear();

  return `${month} ${day}, ${year}`;
}
const apartmentFeatures: apartmentFeaturesType = {
  age_of_building: "5-10 Years",
  balcony: 2,
  parking: "Bike and Car",
  possession: "Immediately",
  posted_on: new Date(getCurrentDate()),
  preferred_tenant: "Family",
  no_of_bedrooms: 2,
  property_type: "Apartment",
};
export default function Apartment({ params }: { params: { id: string } }) {
  return (
    <div>
      <ApartmentDetails details={details} />
      <div className={" flex justify-start mx-44 items-center"}>
        <div className={`grid grid-cols-2 gap-5 `}>
          <ApartmentAmneties />
          <ApartmentFeatures {...apartmentFeatures} />
        </div>
      </div>
    </div>
  );
}
