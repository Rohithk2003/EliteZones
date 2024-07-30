import { Button } from "@/components/ui/button";

export function NoApartmentWithGivenId() {
	return (
		<div className="flex min-h-[80vh] flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-md text-center">
				<div className="mx-auto h-12 w-12 text-primary" />
				<h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
					Oops, something went wrong!
				</h1>
				<p className="mt-4 text-muted-foreground">
					We were unable to get the data of the apartment with the given ID.
				</p>
			</div>
		</div>
	);
}
