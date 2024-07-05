import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const path = ["International", "India"];
export default function Path() {
	return (
		<div className="w-full lg:pl-14 pl-1 h-min mt-10">
			<ul className="flex flex-row gap-10">
				{path.map((pathText, index) => {
					return (
						<li
							key={index}
							className="flex flex-row gap-7 text-gray-500 items-center justify-center"
						>
							<span>{pathText}</span>
							{index !== path.length - 1 && <MdKeyboardArrowRight />}
						</li>
					);
				})}
			</ul>
		</div>
	);
}
