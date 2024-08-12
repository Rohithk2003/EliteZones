import { Button } from "@/components/ui/button";

export function NoDataFoundWithoutButton() {
	return (
		<div className="flex min-h-[50vh] flex-col w-full items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-md text-center">
				<div className="mx-auto h-12 w-12 text-primary" />
				<h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
					Oops, something went wrong!
				</h1>
				<p className="mt-4 text-muted-foreground">
					We&apos;re sorry, but there was an error loading the data. Please try
					again later or contact support if the issue persists.
				</p>
			</div>
		</div>
	);
}
