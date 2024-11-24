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
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";

const navOptions = [
  {
    name: "All",
    link: "/apartment",
  },
  {
    name: "Residential",
    link: "/apartment?search=Residential",
    submenu: [
      {
        name: "Rental",
        link: "/apartment?search=Residential Rental",
      },
      {
        name: "Re Sale",
        link: "/apartment?search=Residential Re Sale",
      },
      {
        name: "Pre Launch",
        link: "/apartment?search=Residential Pre Launch",
      },
      {
        name: "Leased",
        link: "/apartment?search=Residential Lease",
      },
    ],
  },
  {
    name: "Commercial",
    link: "/apartment?search=Commercial",
    submenu: [
      {
        name: "Rental",
        link: "/apartment?search=Commercial Rental",
      },
      {
        name: "Re Sale",
        link: "/apartment?search=Commercial Re Sale",
      },
      {
        name: "Pre Launch",
        link: "/apartment?search=Commercial Pre Launch",
      },
      {
        name: "Leased",
        link: "/apartment?search=Commercial Lease",
      },
    ],
  },
  {
    name: "IT Tech Parks",
    link: "/apartment?search=IT Tech Parks",
    submenu: [
      {
        name: "Rental",
        link: "/apartment?search=IT Tech Parks Rental",
      },
      {
        name: "Re Sale",
        link: "/apartment?search=IT Tech Parks Re Sale",
      },
      {
        name: "Pre Launch",
        link: "/apartment?search=IT Tech Parks Pre Launch",
      },
      {
        name: "Leased",
        link: "/apartment?search=IT Tech Parks Lease",
      },
    ],
  },
  {
    name: "Warehouses",
    link: "/apartment?search=Warehouses",
    submenu: [
      {
        name: "Rental",
        link: "/apartment?search=Warehouses Rental",
      },
      {
        name: "Re Sale",
        link: "/apartment?search=Warehouses Re Sale",
      },
      {
        name: "Pre Launch",
        link: "/apartment?search=Warehouses Pre Launch",
      },
      {
        name: "Leased",
        link: "/apartment?search=Warehouses Lease",
      },
    ],
  },
  {
    name: "Agriculture",
    link: "/apartment?search=Agriculture",
    submenu: [
      {
        name: "Rental",
        link: "/apartment?search=Agriculture Rental",
      },
      {
        name: "Re Sale",
        link: "/apartment?search=Agriculture Re Sale",
      },
      {
        name: "Pre Launch",
        link: "/apartment?search=Agriculture Pre Launch",
      },
      {
        name: "Leased",
        link: "/apartment?search=Agriculture Lease",
      },
    ],
  },
  {
    name: "Post property",
    link: "/add-apartment",
  },
];
export default function Sidebar() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [showDropdownIndex, setShowDropdownIndex] = useState(-1);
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
            <ul className="flex flex-col w-full  gap-1 p-4">
              {navOptions.map((option, index) => {
                return (
                  <li
                    key={index}
                    onClick={() => {
                      if (showDropdownIndex === index) {
                        setShowDropdownIndex(-1);
                      } else {
                        setShowDropdownIndex(index);
                      }
                    }}
                    className="w-full "
                  >
                    <div className="w-full flex flex-row justify-between items-center">
                      <Link
                        href={option.link}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-black transition-colors hover:text-yellow-500"
                        onClick={() => {
                          setShowSidebar(!showSidebar);
                        }}
                      >
                        {option.name}
                      </Link>
                      {option.submenu && (
                        <>
                          <MdKeyboardArrowDown
                            onClick={() => {
                              if (showDropdownIndex === index) {
                                setShowDropdownIndex(-1);
                              } else {
                                setShowDropdownIndex(index);
                              }
                            }}
                            className={`${showDropdownIndex === index ? "rotate-[180deg]" : "rotate-0"} transition-all duration-300 ease-in-out`}
                          />
                        </>
                      )}
                    </div>
                    {option.submenu && (
                      <ul
                        className={` w-44 pl-5  bg-white overflow-hidden flex-col transition-all ease-in-out duration-300 text-black ${index === showDropdownIndex ? "h-40" : "h-0"} z-[1000] rounded-xl gap-3 text-text_secondary font-handsiliguri font-[400]`}
                      >
                        {option.submenu.map((suboption, index) => {
                          return (
                            <li
                              key={index}
                              className="text-md hover:bg-navbar rounded-xl px-2 hover:text-white p-2"
                            >
                              <a href={suboption.link}>{suboption.name}</a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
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
}
