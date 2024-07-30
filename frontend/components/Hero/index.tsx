"use client";
import React from "react";
import styles from "./hero.module.css";
import { LoaderCircle } from "lucide-react";

const Hero = () => {
	const [loaded, setLoaded] = React.useState(false);
	return (
		<div className="flex justify-center relative items-center w-full">
			<video
				onPlay={() => setLoaded(true)}
				src={"/video/video.mp4"}
				autoPlay
				loop
				muted
				className={`w-full h-full object-cover z-[-1] absolute `}
			/>

			<div className={`${styles.hero} w-full md:h-[50vh] lg:h-[75vh] `}>
				<div className="flex flex-col  justify-center items-center font-SairaSencil container  w-full ">
					<p className=" max-w-7xl xl:text-[70px] lg:text-[50px] md:text-start text-center text-[60px] text-white font-saira">
						Welcome to Elite Zones
					</p>
					<div className="w-full flex justify-center items-center ">
						<div className="w-[47rem] flex justify-center items-center ">
							<div className="md:text-[30px] text-[35px] text-center text-white font-mono   w-96 ">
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
