"use client";
import { addApartment } from "@/actions/addApartment";
import { useSession } from "next-auth/react";
import React from "react";
import { toast } from "react-toastify";

export default function AddApartmentForm() {
  const { update } = useSession();
  const [showLoading, setShowLoading] = React.useState(false);
  const [type, SetType] = React.useState("Residential Rental");
  const handleSubmit = async (formData: FormData) => {
    const res: any = await addApartment(formData);
    let message = "";
    if (!res.error) {
      message = "Apartment listed successfully";
      toast.success(message);
      setTimeout(() => {
        window.location.href = "/apartment/" + res.data.id;
      }, 1000);
      let form: any = document.getElementById("add-apartment-form");
      // form.reset();
      await update({
        token: 0,
      });
      return;
    }
    Object.keys(res.error).map((key: string, index) => {
      if (index == 0)
        message += `${key.replaceAll("_", " ").split(" ").join(" ")}: ${res.error[key]}\n`;
    });
    toast.error(message);
    setShowLoading(false);
  };
  return (
    <div className="w-full min-h-screen flex justify-center p-5 items-center">
      <div
        className="rounded-lg border bg-card text-card-foreground shadow-sm md:max-w-4xl md:mx-auto w-full md:p-10"
        data-v0-t="card"
      >
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="whitespace-nowrap tracking-tight text-3xl font-bold">
            List Your Apartment
          </h3>
          <p className="text-sm text-muted-foreground">
            Enter the details below to advertise your property.
          </p>
        </div>
        <div className="p-6">
          <form
            action={handleSubmit}
            id="add-apartment-form"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <div className="flex flex-col flex-wrap gap-4">
              <div className="grid gap-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="name"
                  name="name"
                  placeholder="Name.."
                />
              </div>
              <div className="grid gap-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="square-footage"
                >
                  Square Footage
                </label>
                <input
                  className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="square-footage"
                  name="square_feet"
                  placeholder="1,500 sq ft"
                  type="number"
                />
              </div>
              <div className="grid gap-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="image"
                >
                  Upload Image
                </label>
                <input
                  className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="image"
                  name="images"
                  type="file"
                />
              </div>
              <div className="grid gap-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="price"
                >
                  Price
                </label>
                <input
                  className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="price"
                  name="cost"
                  placeholder="$2,500"
                  type="number"
                />
              </div>
            </div>
            <div className="flex flex-col flex-wrap gap-4">
              <div className="grid gap-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="location"
                >
                  Location
                </label>
                <input
                  className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="location"
                  name="location"
                  placeholder="123 Main St"
                />
              </div>
              <div className="grid gap-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="city"
                >
                  City
                </label>
                <input
                  className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="city"
                  name="city"
                  placeholder="San Francisco"
                />
              </div>

              <div className="grid gap-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="zip"
                >
                  No of toilets
                </label>
                <input
                  className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="toilet"
                  name="no_of_toilets"
                  placeholder="1"
                />
              </div>
              {(type.toLowerCase().includes("residential") ||
                type.toLowerCase().includes("villas")) && (
                <div className="grid gap-2">
                  <label
                    className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                    htmlFor="zip"
                  >
                    No of bedrooms
                  </label>
                  <input
                    className="flex placeholder:text-[#A9A9A9] h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    id="toilet"
                    name="no_of_bedrooms"
                    placeholder="1"
                  />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4 md:col-span-2">
              <div className="grid gap-2 col-span-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="type"
                >
                  Type
                </label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="type"
                  value={type}
                  onChange={(e) => SetType(e.target.value)}
                  name="nearby"
                >
                  <option value="Residential Rental">Residential Rental</option>
                  <option value="Residential Lease">Residential Lease</option>
                  <option value="Residential Re Sale">
                    Residential Re-Sale
                  </option>
                  <option value="Residential Pre Launch">
                    Residential Pre Launch
                  </option>
                  <option value="Residential Rental">Residential Rental</option>
                  <option value="Residential Lease">Residential Lease</option>
                  <option value="Residential Re Sale">
                    Residential Re-Sale
                  </option>
                  <option value="Residential Pre Launch">
                    Residential Pre Launch
                  </option>

                  <option value="Commercial Rental">Commercial Rental</option>
                  <option value="Commercial Lease">Commercial Lease</option>
                  <option value="Commercial Re Sale">Commercial Re-Sale</option>
                  <option value="Commercial Pre Launch">
                    Commercial Pre Launch
                  </option>

                  <option value="IT Tech Parks Rental">
                    IT Tech Parks Rental
                  </option>
                  <option value="IT Tech Parks Lease">
                    IT Tech Parks Lease
                  </option>
                  <option value="IT Tech Parks Re Sale">
                    IT Tech Parks Re-Sale
                  </option>
                  <option value="IT Tech Parks Pre Launch">
                    IT Tech Parks Pre Launch
                  </option>

                  <option value="Warehouses Rental">Warehouses Rental</option>
                  <option value="Warehouses Lease">Warehouses Lease</option>
                  <option value="Warehouses Re Sale">Warehouses Re-Sale</option>
                  <option value="Warehouses Pre Launch">
                    Warehouses Pre Launch
                  </option>

                  <option value="Agricultural Rental">
                    Agricultural Rental
                  </option>
                  <option value="Agricultural Lease">Agricultural Lease</option>
                  <option value="Agricultural Re Sale">
                    Agricultural Re-Sale
                  </option>
                  <option value="Agricultural Pre Launch">
                    Agricultural Pre Launch
                  </option>

                  <option value="Villas Rental">Villas Rental</option>
                  <option value="Villas Lease">Villas Lease</option>
                  <option value="Villas Re Sale">Villas Re-Sale</option>
                  <option value="Villas Pre Launch">Villas Pre Launch</option>
                </select>
              </div>
              <div className="grid gap-2 col-span-2">
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
                  htmlFor="description"
                >
                  Description
                </label>
                <textarea
                  className="flex min-h-[80px] placeholder:text-[#A9A9A9] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="description"
                  name="description"
                  rows={5}
                  placeholder="Describe your apartment..."
                ></textarea>
              </div>
              <div className="flex justify-center items-center  col-span-2 w-full">
                <div className="relative w-32 h-10">
                  <button
                    type="submit"
                    onClick={() => {
                      setShowLoading(true);
                    }}
                    className="inline-flex items-center w-32 h-10 justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-main text-white hover:bg-main/90 px-4 py-2"
                  >
                    {showLoading ? "Saving.." : "Submit"}
                  </button>
                  {showLoading && (
                    <div className="w-32 h-full bg-black opacity-[0.5] absolute top-0 left-0 z-10"></div>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
