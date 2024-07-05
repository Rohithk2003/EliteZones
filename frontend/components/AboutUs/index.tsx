import React from "react";
import Image from "next/image";
import abt_image from "@/public/HomePage/abt-left-crop.png";
import abt_image2 from "@/public/HomePage/abt-right.png";
import styles from "./AboutUs.module.css";

const AboutUs = () => {
	return (
		<>
			<div className={`${styles.top} md:mx-20 mx-5 md:p-20`}>
				<h1>Who are we?</h1>
				<div
					className={` w-full grid place-items-center items-center lg:grid-cols-2 grid-cols-1 justify-center flex-wrap`}
				>
					<div className={` w-full `}>
						<Image
							className={`${styles.img} md:w-max w-full`}
							src={abt_image}
							alt="logo"
						/>
					</div>
					<div className={styles.right}>
						<p>
							Mahijha properties management consultancy pvt ltd deal with the
							services of buy & sale of all real estated&apos;s properties in
							the brand name of Elite zones. We deal with Ultra-premium gated
							communitiesd&apos; apartments, homes & villas marketing in the
							metro cities of sub-continent India. As India has highest growing
							potentially in the all sectors of the businesses in coming decades
						</p>
					</div>
				</div>
				<div className={`flex flex-row flex-wrap pt-10`}>
					<div
						className={`order-2 md:order-1 md:w-[60%] w-full p-[20px] ${styles.left2}`}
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
							shopping malls, retail, office spaces, hotels, or other spaces
							used for business purposes.
							<br />
							<br />
							<b>Industrial Real Estate:</b> The industrial real estate segment
							is comprised of properties used for manufacturing and production,
							such as factories, plants, and warehouses.
						</p>
					</div>
					<div className={`md:order-2 order-1 ${styles.rigth2}`}>
						<Image
							className={`${styles.img2} object-cover object-center`}
							src={abt_image2}
							alt="image-right"
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export default AboutUs;
