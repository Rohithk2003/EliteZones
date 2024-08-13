"use client";
import Image from "next/image";
import Link from "next/link";
import logo1 from "@/public/Icons/logo.png";
import logo2 from "@/public/HomePage/logo2.png";
import React, { useState } from "react";
import { CiMail, CiPhone, CiSearch } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { Divide } from "lucide-react";

const navOptions = [
  {
    name: "All",
    link: "/apartment",
  },
  {
    name: "Residential",
    link: "/apartment?search=residential",
  },
  {
    name: "Commercial",
    link: "/apartment?search=commercial",
  },
  {
    name: "IT Parks",
    link: "/apartment?search=it park",
  },

  {
    name: "Warehouses",
    link: "/apartment?search=warehouses",
  },
  {
    name: "Agriculture",
    link: "/apartment?search=agriculture",
  },
  {
    name: "Post property",
    link: "/add-apartment",
  },
];
export default function Sidebar() {
  const [showSidebar, setShowSidebar] = useState(false);
  return (
    <div className="">
      {showSidebar ? (
        <IoMdClose
          size={32}
          className="rounded-xl"
          onClick={() => {
            setShowSidebar(!showSidebar);
          }}
        />
      ) : (
        <GiHamburgerMenu
          onClick={() => {
            setShowSidebar(!showSidebar);
          }}
          size={32}
        />
      )}
      <aside
        className={`${showSidebar ? "-translate-x-1.5" : "translate-x-[-200%]"} font-inter	shadow-2xl transition-all ease-in-out duration-300 fixed bg-white left-0 top-0 w-72 h-screen z-[4000]`}
      >
        <div className="flex flex-col h-full  text-black bg-white  dark:border-gray-800 shadow-sm">
          <div className="border-b w-full border-gray-200 dark:border-gray-800 flex items-center gap-4">
            <div className="relative flex flex-row w-full px-2 justify-between p-5 items-center">
              <IoMdClose
                size={20}
                className="hover:cursor-pointer w-[10%]"
                onClick={() => {
                  setShowSidebar(!showSidebar);
                }}
              />
              <Link href="/" className="w-[90%]">
                <div className="w-full  justify-center items-center  h-20 flex flex-row">
                  <Image
                    className="w-full h-full object-contain"
                    src={logo1}
                    alt="logo1"
                    onClick={() => {
                      setShowSidebar(!showSidebar);
                    }}
                  />
                </div>
              </Link>
            </div>
          </div>
          <nav className="flex overflow-auto h-full">
            <div>
              <ul className="grid gap-1 p-4">
                {navOptions.map((option, index) => {
                  return (
                    <>
                      {option.name === "Add Apartment" ? (
                        <>
                          <Link href={option.link}>
                            <div
                              key={index}
                              className={"text-center font-source"}
                              onClick={() => {
                                setShowSidebar(!showSidebar);
                              }}
                            >
                              {option.name}
                            </div>
                          </Link>
                        </>
                      ) : (
                        <li key={index}>
                          <Link
                            href={option.link}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-black transition-colors"
                            onClick={() => {
                              setShowSidebar(!showSidebar);
                            }}
                          >
                            {option.name}
                          </Link>
                        </li>
                      )}
                    </>
                  );
                })}
              </ul>
            </div>
          </nav>
          <div className="flex flex-col justify-center items-start gap-3 w-full p-5">
            <div className="flex flex-row justify-center items-center p-[2px] gap-1 ">
              <CiPhone className="text-primary" size={22} />
              <a
                href="tel:9876543210"
                className="text-[15px] text-text_secondary font-handsiliguri font-[400]"
              >
                +91 98765 43210
              </a>
            </div>
            <div className="flex flex-row justify-center items-center p-[2px] gap-1 ">
              <CiMail className="text-primary" size={22} />
              <a
                href="mailto:info@globalscholars.com"
                className="text-[15px] text-text_secondary font-handsiliguri font-[400]"
              >
                info@elitezones.com
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
	
	return (
		<div className="">
			{showSidebar ? (
				<IoMdClose
					size={32}
					onClick={() => {
						setShowSidebar(!showSidebar);
					}}
				/>
			) : (
				<GiHamburgerMenu
					onClick={() => {
						setShowSidebar(!showSidebar);
					}}
					size={32}
				/>
			)}
			<aside
				className={`${showSidebar ? "-translate-x-1.5" : "translate-x-[-200%]"} font-inter	shadow-2xl transition-all ease-in-out duration-300 fixed bg-white left-0 top-0 w-72 h-screen z-[4000]`}
			>
				<div className="flex flex-col h-full  text-black bg-white  dark:border-gray-800 shadow-sm">
					<div className="border-b w-full border-gray-200 dark:border-gray-800 flex items-center gap-4">
						<div className="relative flex flex-row w-full px-2 justify-between p-5 items-center">
							<IoMdClose
								size={20}
								className="hover:cursor-pointer w-[10%]"
								onClick={() => {
									setShowSidebar(!showSidebar);
								}}
							/>
							<Link
								href="/"
								className="w-[90%]"
							>
								<div className="w-full  justify-center items-center  h-20 flex flex-row">
									<Image
										className="w-full h-full object-contain"
										src={logo1}
										alt="logo1"
										onClick={() => {
											setShowSidebar(!showSidebar);
										}}
									/>
								</div>
							</Link>
						</div>
					</div>
					<nav className="flex overflow-auto h-full">
						<div>
							<ul className="grid gap-1 p-4">
								{navOptions.map((option, index) => {
									return (
										<li key={index}>
											<Link
												href={option.link}
												onClick={() => {
													setShowSidebar(!showSidebar);
												}}
												className="flex items-center gap-3 px-3 py-2 rounded-lg text-black transition-colors"
											>
												{option.name}
											</Link>
										</li>
									);
								})}
							</ul>
						</div>
					</nav>
					<div className="flex flex-col justify-center items-start gap-3 w-full p-5">
						<div className="flex flex-row justify-center items-center p-[2px] gap-1 ">
							<CiPhone
								className="text-primary"
								size={22}
							/>
							<a
								href="tel:9876543210"
								className="text-[15px] text-text_secondary font-handsiliguri font-[400]"
							>
								+91 98765 43210
							</a>
						</div>
						<div className="flex flex-row justify-center items-center p-[2px] gap-1 ">
							<CiMail
								className="text-primary"
								size={22}
							/>
							<a
								href="mailto:info@globalscholars.com"
								className="text-[15px] text-text_secondary font-handsiliguri font-[400]"
							>
								info@elitezones.com
							</a>
						</div>
					</div>
				</div>
			</aside>
		</div>
	);
}
