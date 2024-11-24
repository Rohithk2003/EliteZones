import { FaLinkedinIn, FaPhone } from "react-icons/fa";

import {
  FaBuilding,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa6";
import { CiLocationOn, CiMail } from "react-icons/ci";
import React from "react";
import styles from "./Footer.module.css";
import Image from "next/image";
import footer_logo from "@/public/Icons/logo.png";
import logo2 from "@/public/HomePage/logo2.png";
const UsefulLinks = [
  {
    title: "ALL",
    link: "/apartment",
  },
  {
    title: "RESIDENTIAL",
    link: "/apartment?search=residential",
  },
  {
    title: "COMMERCIAL",
    link: "/apartment?search=commercial",
  },
  {
    title: "IT PARKS",
    link: "/apartment?search=it park",
  },

  {
    title: "WAREHOUSES",
    link: "/apartment?search=warehouses",
  },
  {
    title: "AGRICULTURE",
    link: "/apartment?search=agriculture",
  },
];
const cities = ["Bangalore", "Hyderabad", "Chennai", "Delhi", "Mumbai", "Pune"];
export default function Footer() {
  return (
    <footer className=" text-gray-500  bg-[#023047]  w-full  mt-auto">
      <div className=" md:justify-between justify-center flex-wrap  flex px-4 py-10 md:mx-auto mx-0 md:px-8">
        <div className="grid 2xl:grid-cols-4 xl:grid-cols-4 lg:grid-cols-2 sm:grid-cols-2 grid-cols-1 sm:place-content-start place-content-center lg:pr-20  md:w-auto w-full  gap-20 ">
          <div className="md:w-auto w-full mr-20 ">
            <div className="md:max-w-[250px] w-full  flex flex-col gap-2 justify-center items-center p-2 lg:ml-[80px] ">
              <div className="flex flex-row justify-start items-center ">
<<<<<<< HEAD
                {/* <h1 className={styles['nav-title']}><span className={styles['captilize']}>E</span>LITE<span className={styles['captilize']}>Z</span>ONES.IN</h1> */}
                <div className={` ${styles.logomain}`}>
=======
                <div className={styles.logomain}>
>>>>>>> 609002a4a91ca4e436894bb41a887a2e9f924cf6
                  <Image
                    className={` ${styles.footer_logo}`}
                    src={footer_logo}
                    width={300}
                    height={300}
                    alt="elite-zones footer_logo | - House,plots,villas and flats for sale in bangalore "
                  />
                </div>
                <div
                  className={`text-footer_text leading-none flex flex-col gap-0  text-[25px] font-homenaje`}
                ></div>
              </div>
              <div className="grid grid-rows-2 font-inter font-light place-items-center text-white leading-relaxed mt-2 text-[15px] text-center">
                <p>Do you have any questions?</p>
                <p> Please let us know</p>
              </div>
              <div className="flex flex-row gap-4 py-4 justify-center items-center w-full">
                <a href="https://www.instagram.com/elitezones_bangalore_property">
                  <FaInstagram className="text-gray-400" size={30} />
                </a>
                {/* <FaInstagram className="text-gray-400" /> */}
                {/* <FaLinkedinIn className="text-gray-400" /> */}
                {/* <FaTwitter className="text-gray-400" /> */}
              </div>
            </div>
          </div>
<<<<<<< HEAD
          <div className="flex flex-col  items-start  md:w-max w-full gap-5 ">
=======
          <div className="flex flex-col  items-start   w-full gap-5">
>>>>>>> 609002a4a91ca4e436894bb41a887a2e9f924cf6
            <div className="text-white font-bold font-inter text-[20px] ">
              Contact
            </div>
            <hr className=" bg-read_more_button h-[2px] border-0  md:w-60 w-3/4 bg-[#028090]"></hr>
            <ul className="flex flex-col gap-6">
              <li className="flex flex-row gap-2 text-white  font-[400] text-[17px] font-inter">
                <CiMail className="text-white" size={20} />
                <p>info@elitezones.com</p>
              </li>
              <li className="flex flex-row text-white font-[400]  gap-2 text-[17px] font-inter">
                <FaPhone className="text-white" size={16} />
                <p>+91 9916410832</p>
              </li>
              <li className="flex flex-row text-white font-[400]  gap-2 text-[17px] font-inter">
                <FaPhone className="text-white" size={16} />
                <p>+91 8618461729</p>
              </li>
              <li className="flex flex-row text-white max-w-56  font-[400]  gap-2 text-[17px] font-inter">
                <div>
                  <FaBuilding className="text-white " size={20} />
                </div>
                <p>Mahijha properties management consultancy pvt ltd</p>
              </li>
              <li className="flex flex-row gap-2 text-white font-[400] text-[17px] font-inter">
                <CiLocationOn className="text-white" size={20} />
                <p className="max-w-56">
                  Jbr Tech Park, Plot No. 77, 6th Rd, EPIP Zone, Whitefield,
                  Bengaluru, Karnataka 560066
                </p>
              </li>
            </ul>
          </div>
          <div className="flex flex-col  items-start w-full gap-5">
            <div className="text-white font-bold font-inter text-[20px] ">
              Useful Links
            </div>
            <hr className=" bg-read_more_button h-[2px] border-0  md:w-32 w-3/4 bg-[#028090]"></hr>
            <ul className="flex flex-col gap-2">
              {UsefulLinks.map((link) => (
                <li
                  key={link.title}
                  className="flex flex-row hover:underline hover:text-white gap-2 text-footer_link_text font-light text-[15px] font-inter"
                >
                  <a href={`${link.link}`}>{link.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col  items- w-full gap-5">
            <div className="text-white font-bold font-inter text-[20px] ">
              Cities
            </div>
            <hr className=" bg-read_more_button h-[2px] border-0  md:w-56 w-3/4 bg-[#028090]"></hr>
            <ul className="flex flex-col gap-2">
              {cities.map((city, index) => (
                <li
                  key={index}
                  className="flex flex-row hover:underline hover:text-white gap-2 text-footer_link_text font-light text-[15px] font-inter"
                >
                  <a href={`/apartment?city=${city}`}>{city}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="p-2  bg-footer_bottom w-full  text-white items-center justify-center flex">
        <div className="mt-4 sm:mt-0">
          &copy; Copyright 2024 - Elite Zones -
          <a href="/privacy-policy"> Privacy Policy</a>
        </div>
      </div>
      <style>{`
				.svg-icon path,
				.svg-icon polygon,
				.svg-icon rect {
					fill: currentColor;
				}
			`}</style>
    </footer>
  );
}
