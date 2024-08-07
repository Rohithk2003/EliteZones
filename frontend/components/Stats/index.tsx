import React, { useEffect, useRef, useState } from "react";
import styles from "./Stats.module.css";

const Stats = () => {
	const [isVisible, setIsVisible] = useState({
		item1: false,
		item2: false,
		item3: false,
	});
	const itemRefs = [useRef(null), useRef(null), useRef(null)];

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry, index) => {
					if (entry.isIntersecting) {
						setIsVisible((prev) => ({ ...prev, [`item${index + 1}`]: true }));
					}
				});
			},
			{ threshold: 0.1 } // Adjust the threshold as needed
		);

		itemRefs.forEach((ref) => {
			if (ref.current) {
				observer.observe(ref.current);
			}
		});

		return () => {
			itemRefs.forEach((ref) => {
				if (ref.current) {
					observer.unobserve(ref.current);
				}
			});
		};
	}, [itemRefs]);

	return (
		<div className={`${styles.stat_container} grid md:grid-cols-3 grid-cols-1`}>
			<div
				ref={itemRefs[0]}
				className={`${styles.stat_item} transition-opacity duration-700 ${
					isVisible.item1 ? "opacity-100" : "opacity-0"
				}`}
			>
				<h1 className="font-inria_serif">3000+</h1>
				<p className="font-inter">
					Number of
					<br /> properties for sale
				</p>
			</div>
			<div
				ref={itemRefs[1]}
				className={`${styles.stat_item} transition-opacity duration-700 ${
					isVisible.item2 ? "opacity-100" : "opacity-0"
				}`}
			>
				<h1 className="font-inria_serif">100+</h1>
				<p className="font-inter">
					Successful
					<br /> Purchases
				</p>
			</div>
			<div
				ref={itemRefs[2]}
				className={`${styles.stat_item} transition-opacity duration-700 ${
					isVisible.item3 ? "opacity-100" : "opacity-0"
				}`}
			>
				<h1 className="font-inria_serif">14+</h1>
				<p className="font-inter">Over Cities</p>
			</div>
		</div>
	);
};

export default Stats;
