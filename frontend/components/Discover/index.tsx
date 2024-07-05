import React from "react";
import styles from "./Discover.module.css";

const Discover = () => {
	return (
		<div className={"max-w-8xl lg:px-44 md:px-20 px-10 w-full"}>
			<h1
				className={`${styles.my_heading}  lg:w-auto w-full lg:text-start text-center`}
			>
				Discover Properties
			</h1>
			<div className={`justify-center items-center ${styles.cards_container}`}>
				<div className={styles.card}>
					<div className={styles.img1}></div>
					<h2 className={`${styles.my_h2} font-mono`}>
						Residential <br />
						Real Estate
					</h2>
				</div>
				<div className={styles.card}>
					<div className={styles.img2}></div>
					<h2 className={`${styles.my_h2} font-mono`}>
						Commercial <br />
						Real Estate
					</h2>
				</div>
				<div className={styles.card}>
					{/* <Image src={ind_img} alt='' className={styles.img}/> */}
					<div className={styles.img3}></div>
					<h2 className={`${styles.my_h2} font-mono`}>
						Industrial <br />
						Real Estate
					</h2>
				</div>
			</div>
		</div>
	);
};

export default Discover;
