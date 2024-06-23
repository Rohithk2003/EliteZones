import ApartmentDetails from "@/components/Apartment/ApartmentDetails";
import ApartmentNearby from "../../../components/Apartment/ApartmentNearby";
import ApartmentFeatures from "@/components/Apartment/ApartmentFeatures";
import { apartmentFeaturesType, ApartmentOverviewType } from "@/types/types";
import ApartmentOverview from "@/components/Apartment/AparmentOverview";
import ApartmentDescription from "@/components/Apartment/ApartmentDescription";
import ApartmentAmenities from "@/components/Apartment/ApartmentAmenities";
import SimilarProperties from "@/components/Apartment/SimilarProperties";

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
// Function to generate random data
function generateRandomApartmentData(): ApartmentOverviewType {
  const furnishingStatusOptions = [
    "Fully Furnished",
    "Semi Furnished",
    "Unfurnished",
  ];
  const waterSupplyOptions = ["24 Hours", "12 Hours", "No Water Supply"];
  const facingOptions = ["North", "South", "East", "West"];
  const floorOptions = ["Ground Floor", "1st Floor", "2nd Floor", "3rd Floor"];
  const bathroomOptions = [1, 2, 3, 4]; // Assuming number of bathrooms can be between 1 to 4
  const yesNoOptions = ["Yes", "No"];

  const randomIndex = (array: any[]) =>
    Math.floor(Math.random() * array.length);

  return {
    furnishing_status:
      furnishingStatusOptions[randomIndex(furnishingStatusOptions)],
    water_supply: waterSupplyOptions[randomIndex(waterSupplyOptions)],
    facing: facingOptions[randomIndex(facingOptions)],
    floor: floorOptions[randomIndex(floorOptions)],
    bathroom: bathroomOptions[randomIndex(bathroomOptions)],
    non_veg_allowed: yesNoOptions[randomIndex(yesNoOptions)],
    gated_security: yesNoOptions[randomIndex(yesNoOptions)],
  };
}

const randomApartmentData = generateRandomApartmentData();

const description =
  "Imagine a modern apartment nestled in a bustling urban neighborhood. As you step inside, you're greeted by an open-plan living space that seamlessly combines the kitchen, dining, and lounge areas. The kitchen, adorned with sleek stainless steel appliances and granite countertops, exudes a contemporary charm.\n" +
  "\n" +
  "Large windows flood the apartment with natural light, offering views of the city skyline or a tranquil courtyard below, depending on its location. The living area is furnished with a comfortable sofa and a minimalist coffee table, perfect for relaxing after a long day.\n" +
  "\n" +
  "Moving through the hallway, you find a cozy bedroom, its walls painted in calming tones to create a peaceful atmosphere. A queen-sized bed with soft linens invites you to unwind, while a spacious closet provides ample storage for your belongings.\n" +
  "\n" +
  "The bathroom is modern and functional, featuring elegant tiles, a rain shower, and a vanity with plenty of counter space. It's a sanctuary where you can indulge in a refreshing shower or a relaxing bath.\n" +
  "\n" +
  "Throughout the apartment, hardwood floors add warmth, and tasteful artwork on the walls adds character and personality. The space is thoughtfully designed with contemporary fixtures and furnishings, creating a stylish yet comfortable environment that feels like home in the heart of the city.";

const amenities = ["Rain Water Harvesting", "Rain Water Harvesting"];

export default function Apartment({ params }: { params: { id: string } }) {
  return (
    <div className={"min-h-screen"}>
      <ApartmentDetails details={details} />
      <div className={" h-full flex justify-start flex-col mx-44 items-center"}>
        <div className={`grid grid-cols-2 gap-5 `}>
          <ApartmentNearby />
          <ApartmentFeatures {...apartmentFeatures} />
        </div>
        <div
          className={"min-h-screen p-2 py-20 grid grid-cols-3 w-full gap-10"}
        >
          <div
            className={
              "col-span-2 w-full flex flex-col justify-start items-start"
            }
          >
            <ApartmentOverview {...randomApartmentData} />
            <ApartmentDescription description={description} />
            <ApartmentAmenities amenities={amenities} />
          </div>
          <div className={""}>
            <SimilarProperties />
          </div>
        </div>
      </div>
    </div>
  );
}
