import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
export default function QueryResultsHeading({
	location,
}: {
	location: string | null;
}) {
	return (
		<>
			{location && (
				<div className="w-full md:pl-14 pl-1 h-10 mt-6">
					<div className="flex flex-row gap-10 text-xl">
						Property for sale in {location}
					</div>
				</div>
			)}
		</>
	);
}
