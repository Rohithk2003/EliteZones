import FilterItem from "../FilterItem";
import { CiMap, CiSearch } from "react-icons/ci";
import { LuSettings2 } from "react-icons/lu";

const filterProps = [
	"Buy",
	"Bangalore",
	"Property type",
	"Price",
	"Bed",
	"Filters",
];

export default function FilterComponent() {
	return (
		<div className="w-full flex border-t  p-5 pb-0 flex-row gap-4 items-center justify-center">
			{filterProps.map((filterVal, index) => {
				return (
					<div
						key={index}
						className="flex flex-row gap-4"
					>
						<FilterItem filter={filterVal} />
						{index == 2 && (
							<div className="relative">
								<input
									className="border pl-10 border-gray-400 z-9 placeholder:text-gray-300 p-2 rounded-md w-96"
									placeholder="Country, State, City, Postal code"
								/>
								<CiSearch
									className="absolute z-10 top-3 left-2"
									size={20}
								/>
							</div>
						)}
					</div>
				);
			})}
			<div className="max-w-44 test gap-2 h-10 border hover:bg-black hover:text-white border-gray-400 rounded-full p-4 text-center items-center flex justify-center">
				<LuSettings2 />
				Filters
			</div>
			<div className="max-w-44 test gap-2 h-10  hover:bg-black hover:text-white border-gray-400 rounded-full p-4 text-center items-center flex justify-center">
				<CiMap />
				Map
			</div>
		</div>
	);
}
