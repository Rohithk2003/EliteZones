import Link from "next/link";
import styles from "./Navbar.module.css";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import { RxAvatar } from "react-icons/rx";
import ProfileComponent from "../ProfileComponent";
import Image from "next/image";
import logo1 from "@/public/HomePage/abt-left-crop.png";
import logo2 from "@/public/HomePage/logo2.png";
import { GiHamburgerMenu } from "react-icons/gi";
import Sidebar from "../Sidebar";
import { CiMail, CiPhone } from "react-icons/ci";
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

const Navbar = async () => {
  const session = await getServerSession(authOptions);
  return (
    <>
      <nav className={` bg-navbar text-white lg:block hidden shadow-md `}>
        <div className=" lg:mx-10  relative mx-2 h-20 py-5 font-source flex justify-between items-center">
          <div
            className={
              "min-w-1/2 flex  flex-row gap-10 items-center justify-start"
            }
          >
            <Link href="/">
              <div className="w-full object-fit justify-center items-center  h-20 flex flex-row ">
                <Image
                  className=" w-36 object-contain"
                  src={"/Icons/logo.png"}
                  width={5000}
                  height={5000}
                  alt="logo1"
                />
                {/* <Image
								className="w-40 object-scale-down h-full"
								src={logo2}
								alt="logo2"
							/> */}
              </div>
            </Link>
            <ul
              className={
                "lg:flex hidden flex-grow flex-row gap-5 items-center h-full font-source text-[14px] leading-[21px] "
              }
            >
              {navOptions.map((item, index) => {
                return (
                  <div key={index} className="relative group">
                    <a className={"text-center font-source"} href={item.link}>
                      {item.name}
                    </a>
                    {item.submenu && (
                      <ul className=" hidden w-44 group-hover:flex bg-white absolute flex-col text-black  z-[1000] rounded-xl gap-3 text-text_secondary font-handsiliguri font-[400]">
                        {item.submenu.map((subitem, index) => {
                          return (
                            <li
                              key={index}
                              className="text-md hover:bg-navbar rounded-xl px-2 hover:text-white p-2"
                            >
                              <a href={subitem.link}>{subitem.name}</a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </ul>
          </div>
          <div className="max-w-1/2 lg:flex hidden justify-end  font-source  items-center">
            <div className="xl:flex flex-row pr-5 hidden">
              <div className="flex flex-col font-source justify-center items-center p-[6px] gap-0.5 ">
                {/* <CiPhone className="text-primary" size={12} /> */}
                <a
                  href="tel:9876543210"
                  className="text-[14px] text-text_secondary font-handsiliguri font-[400]"
                >
                  +91 9916410832
                </a>
                <a
                  href="tel:9876543210"
                  className="text-[14px] text-text_secondary font-handsiliguri font-[400]"
                >
                  +91 8618461729
                </a>
              </div>
              <div className="flex flex-row font-source justify-center items-center p-[6px] gap-1 ">
                <CiMail className="text-primary" size={22} />
                <a href="mailto:elitezonescontact@gmail.com">
                  <div className="text-[14px] text-text_secondary font-handsiliguri font-[400]">
                    elitezonescontact@gmail.com
                  </div>
                </a>
              </div>
            </div>
            <ProfileComponent session={session} />
          </div>
          <div className={"lg:hidden flex"}>
            <Sidebar />
          </div>
        </div>
      </nav>
      <nav className={`  text-white bg-navbar lg:hidden block shadow-md`}>
        <div className=" lg:mx-10  relative mx-2 h-20 py-5 font-source flex justify-between items-center">
          <div className={"lg:hidden flex"}>
            <Sidebar />
          </div>

          <div className={" flex  flex-row gap-10 items-center justify-start"}>
            <Link href="/">
              <div className="w-full object-fit justify-center items-center  h-20 flex flex-row">
                <Image
                  className=" w-32 object-contain"
                  src={"/Icons/logo.png"}
                  width={5000}
                  height={5000}
                  alt="logo1"
                />
              </div>
            </Link>
          </div>
          <div className="max-w-1/2  justify-end  font-source  items-center">
            <ProfileComponent session={session} />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
