import { addApartment } from "@/actions/addApartment";
import React from "react";

export default function AddApartment() {
	return (
		<div className="w-full min-h-screen flex justify-center items-center">
			<div
				className="rounded-lg border bg-card text-card-foreground shadow-sm max-w-4xl mx-auto p-6 sm:p-8 md:p-10"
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
						action={addApartment}
						className="grid grid-cols-1 md:grid-cols-2 gap-6"
					>
						<div className="flex flex-col gap-4">
							<div className="grid gap-2">
								<label
									className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
									htmlFor="name"
								>
									Apartment Name
								</label>
								<input
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
									id="name"
									name="name"
									placeholder="Luxury Loft Apartment"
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
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
									id="image"
									name="image"
									type="file"
								/>
							</div>
							<div className="grid gap-2">
								<label
									className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
									htmlFor="description"
								>
									Description
								</label>
								<textarea
									className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
									id="description"
									name="description"
									rows={5}
									placeholder="Describe your apartment..."
								></textarea>
							</div>
							<div className="grid gap-2">
								<label
									className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
									htmlFor="price"
								>
									Price
								</label>
								<input
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
									id="price"
									name="cost"
									placeholder="$2,500"
									type="number"
								/>
							</div>
						</div>
						<div className="flex flex-col gap-4">
							<div className="grid gap-2">
								<label
									className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
									htmlFor="location"
								>
									Location
								</label>
								<input
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
									id="toilet"
									name="no_of_toilets"
									placeholder="94101"
								/>
							</div>
							<div className="grid gap-2">
								<label
									className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium"
									htmlFor="zip"
								>
									No of bedrooms
								</label>
								<input
									className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
									id="toilet"
									name="no_of_bedrooms"
									placeholder="94101"
								/>
							</div>
						</div>
						<div className="flex items-center p-6">
							<div className="flex justify-end">
								<button
									type="submit"
									className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-main text-white hover:bg-main/90 h-10 px-4 py-2"
								>
									List Apartment
								</button>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
