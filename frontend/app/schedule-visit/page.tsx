import React from "react";

export default function ScheduleVisit() {
	return (
		<div className="flex justify-center items-center w-full  min-h-screen pt-0">
			<div className="w-full ">
				<section className="w-full bg-main text-white flex justify-center  items-center  py-12 md:py-20 lg:py-24">
					<div className="container px-4 md:px-6">
						<div className="max-w-2xl mx-auto text-center space-y-4">
							<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
								Schedule a Visit
							</h1>
							<p className="text-lg md:text-xl">
								Find your dream apartment and book a visit today.
							</p>
						</div>
					</div>
				</section>
				<section className="flex justify-center items-center py-12 md:py-20 lg:py-24">
					<div className="container px-4 md:px-6">
						<div className="grid md:grid-cols-2 gap-8 lg:gap-12">
							<div>
								<h2 className="text-2xl md:text-3xl font-bold mb-4">
									Book Your Appointment
								</h2>
								<form className="space-y-4">
									<div>
										<label
											className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
											htmlFor="name"
										>
											Name
										</label>
										<input
											className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
											id="name"
											placeholder="Enter your name"
										/>
									</div>
									<div>
										<label
											className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
											htmlFor="email"
										>
											Email
										</label>
										<input
											className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
											id="email"
											placeholder="Enter your email"
											type="email"
										/>
									</div>
									<div>
										<label
											className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
											htmlFor="date"
										>
											Preferred Date/Time
										</label>
										<button
											className="inline-flex items-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full justify-start text-left font-normal"
											type="button"
											aria-haspopup="dialog"
											aria-expanded="false"
											aria-controls="radix-:re:"
											data-state="closed"
										>
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="24"
												height="24"
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												stroke-width="2"
												stroke-linecap="round"
												stroke-linejoin="round"
												className="mr-1 h-4 w-4 -translate-x-1"
											>
												<path d="M8 2v4"></path>
												<path d="M16 2v4"></path>
												<rect
													width="18"
													height="18"
													x="3"
													y="4"
													rx="2"
												></rect>
												<path d="M3 10h18"></path>
												<path d="M8 14h.01"></path>
												<path d="M12 14h.01"></path>
												<path d="M16 14h.01"></path>
												<path d="M8 18h.01"></path>
												<path d="M12 18h.01"></path>
												<path d="M16 18h.01"></path>
											</svg>
											Select a date and time
										</button>
									</div>
									<button
										className="inline-flex text-white items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-main text-primary-foreground hover:bg-main/90 h-10 px-4 py-2 w-full"
										type="submit"
									>
										Schedule Visit
									</button>
								</form>
							</div>
							<div>
								<h2 className="text-2xl md:text-3xl font-bold mb-4">
									Similar Apartments
								</h2>
								<div className="space-y-4">
									<div
										className="rounded-lg border bg-card text-card-foreground shadow-sm"
										data-v0-t="card"
									>
										<div className="p-6 grid grid-cols-[1fr_auto] gap-4">
											<div>
												<div className="font-bold text-lg">
													1 Bedroom Apartment
												</div>
												<div className="text-muted-foreground">
													700 sq ft | $1,500/month
												</div>
												<ul className="mt-2 space-y-1 text-sm">
													<li>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="24"
															height="24"
															viewBox="0 0 24 24"
															fill="none"
															stroke="currentColor"
															stroke-width="2"
															stroke-linecap="round"
															stroke-linejoin="round"
															className="w-4 h-4 mr-1 inline-block"
														>
															<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"></path>
															<path d="m14.5 12.5 2-2"></path>
															<path d="m11.5 9.5 2-2"></path>
															<path d="m8.5 6.5 2-2"></path>
															<path d="m17.5 15.5 2-2"></path>
														</svg>
														700 sq ft
													</li>
													<li>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="24"
															height="24"
															viewBox="0 0 24 24"
															fill="none"
															stroke="currentColor"
															stroke-width="2"
															stroke-linecap="round"
															stroke-linejoin="round"
															className="w-4 h-4 mr-1 inline-block"
														>
															<path d="M2 4v16"></path>
															<path d="M2 8h18a2 2 0 0 1 2 2v10"></path>
															<path d="M2 17h20"></path>
															<path d="M6 8v9"></path>
														</svg>
														1 Bedroom
													</li>
													<li>
														<svg
															xmlns="http://www.w3.org/2000/svg"
															width="24"
															height="24"
															viewBox="0 0 24 24"
															fill="none"
															stroke="currentColor"
															stroke-width="2"
															stroke-linecap="round"
															stroke-linejoin="round"
															className="w-4 h-4 mr-1 inline-block"
														>
															<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"></path>
															<line
																x1="10"
																x2="8"
																y1="5"
																y2="7"
															></line>
															<line
																x1="2"
																x2="22"
																y1="12"
																y2="12"
															></line>
															<line
																x1="7"
																x2="7"
																y1="19"
																y2="21"
															></line>
															<line
																x1="17"
																x2="17"
																y1="19"
																y2="21"
															></line>
														</svg>
														1 Bathroom
													</li>
												</ul>
											</div>
											<button className="inline-flex hover:bg-main hover:text-white items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
												Schedule Visit
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
		</div>
	);
}
