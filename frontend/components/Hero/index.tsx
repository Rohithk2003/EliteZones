import React from "react";
import styles from "./hero.module.css";

const Hero = () => {
	return (
		<div className="flex justify-center relative items-center w-full">
			<div
				className={`${styles.hero} w-full md:h-[50vh] lg:h-[75vh] mb-[20px]`}
			>
				<div className="flex flex-col  justify-center items-center font-SairaSencil container  w-full ">
					<p className=" max-w-7xl xl:text-[70px] lg:text-[50px] md:text-start text-center text-[60px] text-[#023047] font-saira">
						Welcome to Elite Zones
					</p>
					<div className="w-full flex justify-center items-center ">
						<div className="w-[47rem] flex justify-end items-center ">
							<div className="md:text-[30px] text-[35px] md:text-start text-center text-[#023047] font-mono   w-96 ">
								The key to Real Asset
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Hero;
