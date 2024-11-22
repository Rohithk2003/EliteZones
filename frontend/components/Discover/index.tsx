import React, { useEffect, useRef, useState } from "react";
import styles from "./Discover.module.css";

const Discover = () => {
  const [isVisible, setIsVisible] = useState({
    card1: false,
    card2: false,
    card3: false,
  });
  const cardRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [`card${index + 1}`]: true }));
          }
        });
      },
      { threshold: 0.2 }, // Adjust threshold as needed
    );

    cardRefs.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      cardRefs.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, [cardRefs]);

  return (
    <div className="max-w-8xl lg:px-44 md:px-20 px-10 w-full">
      <h1
        className={`${styles.my_heading} lg:w-auto w-full lg:text-start text-center`}
      >
        Discover Properties
      </h1>
      <div
        className={`xl:grid-cols-3 place-items-center lg:place-items-start grid md:grid-cols-2 gap-10 grid-cols-1 ${styles.cards_container}`}
      >
        <div
          ref={cardRefs[0]}
          className={`${styles.card} transition-opacity duration-700 ${isVisible.card1 ? "opacity-100" : "opacity-0"}`}
        >
          <div className={styles.img1}></div>
          <h2 className={`${styles.my_h2} font-mono`}>
            Residential <br />
            Real Estate
          </h2>
        </div>
        <div
          ref={cardRefs[1]}
          className={`${styles.card} transition-opacity duration-700 ${isVisible.card2 ? "opacity-100" : "opacity-0"}`}
        >
          <div className={styles.img2}></div>
          <h2 className={`${styles.my_h2} font-mono`}>
            Commercial <br />
            Real Estate
          </h2>
        </div>
        <div
          ref={cardRefs[2]}
          className={`${styles.card} transition-opacity duration-700 ${isVisible.card3 ? "opacity-100" : "opacity-0"}`}
        >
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
