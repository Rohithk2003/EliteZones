import ApartmentDetails from "@/components/Apartment/ApartmentDetails";
import ApartmentNearby from "../../../components/Apartment/ApartmentNearby";
import ApartmentFeatures from "@/components/Apartment/ApartmentFeatures";
import { ApartmentDataFetchType } from "@/types/types";
import ApartmentOverview from "@/components/Apartment/AparmentOverview";
import ApartmentDescription from "@/components/Apartment/ApartmentDescription";
import ApartmentAmenities from "@/components/Apartment/ApartmentAmenities";
import SimilarProperties from "@/components/Apartment/SimilarProperties";
import { apartmentApi, backendUrl } from "@/constants/urls";
import api from "@/app/api";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import { NoDataFound } from "@/components/component/no-data-found";
import { NoApartmentWithGivenId } from "@/components/component/no-apartment-with-id";

export default async function Apartment({
  params,
}: {
  params: { id: string };
}) {
  let data: ApartmentDataFetchType | null = null;
  try {
    const res = await api.get(`${apartmentApi}/${params.id}/`);
    data = res.data;
  } catch (e) {}
  const session = await getServerSession(authOptions);
  // if (!session) {
  // 	redirect("/auth/login");
  // }
  if (!data) {
    return <NoApartmentWithGivenId />;
  }

  const permission =
    data.owner?.id === undefined ? false : data.owner?.id === session?.user.id;
  console.log(session);
  return (
    <div className={"min-h-screen"}>
      <ApartmentDetails
        details={data}
        isEditMode={false}
        is_admin={session ? (session.user.is_admin ? true : permission) : false}
        apartment_id={data.id}
      />
      <div
        className={" h-full flex justify-start flex-col xl:mx-20  items-center"}
      >
        <div
          className={`grid w-full xl:w-auto justify-center 2xl:mx-20 h-max lg:grid-cols-2 grid-cols-1 gap-5 `}
        >
          <ApartmentNearby
            props={data}
            is_admin={
              session ? (session.user.is_admin ? true : permission) : false
            }
          />
          <ApartmentFeatures
            props={data.apartmentfeatures}
            apartment_name={data.name}
            no_of_bedrooms={data.no_of_bedrooms}
            apartment_location={data.location}
            apartment_contact_no={data.contact_no}
            apartment_email={data.email}
            date_posted={data.posted_on ? data.posted_on : null}
            apartment_cost={data.cost}
            apartment_id={data.id?.toString()}
            is_admin={
              session ? (session.user.is_admin ? true : permission) : false
            }
            city={data.city}
            credits={session ? session.user.credits : 0}
            nearby_array={data.nearby}
          />
        </div>
        <div
          className={
            "min-h-screen  xl:py-20 grid xl:grid-cols-5 grid-cols-1 w-full xl:gap-10"
          }
        >
          <div
            className={
              "xl:col-span-3 col-span-1 w-full flex flex-col gap-2 justify-start items-start"
            }
          >
            <ApartmentOverview
              bathroom={data.no_of_toilets}
              props={data.apartmentoverview}
              apartment_id={data.id}
              is_admin={
                session ? (session.user.is_admin ? true : permission) : false
              }
            />

            <ApartmentDescription
              description={data.description}
              apartment_id={data.id}
              is_admin={
                session ? (session.user.is_admin ? true : permission) : false
              }
            />
            <ApartmentAmenities
              amenities={data.amenities}
              apartment_id={data.id}
              is_admin={
                session ? (session.user.is_admin ? true : permission) : false
              }
            />
          </div>
          <div className={"w-full col-span-2"}>
            <SimilarProperties city={data.city} />
          </div>
        </div>
      </div>
    </div>
  );
}
