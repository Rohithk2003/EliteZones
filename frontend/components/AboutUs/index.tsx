import React from "react";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import abt_image from "@/public/Icons/logo.png";
import abt_image2 from "@/public/HomePage/abt-right.png";
import styles from "./AboutUs.module.css";

const AboutUs = () => {
	const { ref: ref1, inView: isVisible1 } = useInView({
		triggerOnce: true, // Only trigger the animation once
		threshold: 0.2, // Trigger when 50% of the element is visible
	});
	const { ref: ref2, inView: isVisible2 } = useInView({
		triggerOnce: true,
		threshold: 0.2,
	});

	return (
		<div className={`${styles.top} md:mx-20 mx-5 lg:p-20 py-3`}>
			<h1 className="lg:text-start text-center font-inter md:py-0 py-10">
				Who are we?
			</h1>
			<div
				ref={ref1}
				className={`w-full grid place-items-center items-center lg:grid-cols-2 grid-cols-1 justify-center flex-wrap transition-opacity duration-700 ${isVisible1 ? "opacity-100" : "opacity-0"}`}
			>
				<div className={` flex justify-center items-center`}>
					<Image
						className={` object-cover object-center `}
						src={"/Icons/logo.png"}
						alt="logo"
						width={500}
						height={500}
					/>
				</div>
				<div className={styles.right}>
					<p className="text-start lg:p-[40px] p-0">
						Mahijha properties management consultancy pvt ltd deal with the
						services of buy & sale of all real estated&apos;s properties in the
						brand name of Elite zones. We deal with Ultra-premium gated
						communitiesd&apos; apartments, homes & villas marketing in the metro
						cities of sub-continent India. As India has highest growing
						potentially in the all sectors of the businesses in coming decades
					</p>
				</div>
			</div>
			<div
				ref={ref2}
				className={` w-full grid lg:grid-cols-3 grid-cols-1  pt-10 transition-opacity duration-700 ${isVisible2 ? "opacity-100" : "opacity-0"}`}
			>
				<div
					className={`order-2 lg:order-1  col-span-2 w-full p-[20px] ${styles.left2}`}
				>
					<p>
						The real estate is defined as business sector that has market of
						land, homes, and buildings. The main segments of the real estate
						sector are residential real estate, commercial real estate, and
						industrial real estate.
						<br />
						<br />
						<b>Residential Real Estate:</b> The residential sector focuses on
						the buying and selling of properties used as homes or for
						non-professional purposes. The residential real estate sector is
						comprised of family homes, apartments, gated community villas and
						more.
						<br />
						<br />
						<b>Commercial Real Estate:</b> The commercial sector consists of
						real estate used for business purposes; common types include
						shopping malls, retail, office spaces, hotels, or other spaces used
						for business purposes.
						<br />
						<br />
						<b>Industrial Real Estate:</b> The industrial real estate segment is
						comprised of properties used for manufacturing and production, such
						as factories, plants, and warehouses.
					</p>
				</div>
				<div
					className={`lg:order-2 order-1 w-full lg:w-auto flex justify-center items-center ${styles.rigth2}`}
				>
					<Image
						className={`${styles.img2} object-cover object-center`}
						src={abt_image2}
						alt="image-right"
					/>
				</div>
			</div>
		</div>
	);
};

export default AboutUs;
