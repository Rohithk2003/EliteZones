import React from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth";

const navOptions = [
  {
    name: "RESIDENTIAL",
    link: "/residential",
  },
  {
    name: "COMMERCIAL",
    link: "/commercial",
  },
  {
    name: "IT PARKS",
    link: "/itparks",
  },
  {
    name: "WAREHOUSES",
    link: "/warehouses",
  },
];

const Navbar = async () => {
  const session = await getServerSession(authOptions);
  return (
    <nav className={`${styles["navbar-con"]} h-16`}>
      <div className={"w-1/2 flex flex-row items-center justify-start"}>
        <Link href="/">
          <h1 className={`${styles["nav-title"]} mr-10`}>
            <span className={styles["captilize"]}>E</span>LITE
            <span className={styles["captilize"]}>Z</span>ONES.IN
          </h1>
        </Link>
        <ul
          className={
            "flex flex-row gap-5 items-center h-full font-inter text-[14px] leading-[21px]"
          }
        >
          {navOptions.map((item, index) => {
            return (
              <Link key={index} className={"text-center"} href={item.link}>
                {item.name}
              </Link>
            );
          })}
        </ul>
      </div>
      <div className={"w-1/2 flex justify-end items-center"}>
        {session ? (
          <div className={"flex flex-row justify-end items-center gap-5"}>
            <span className="inline-flex items-center justify-center size-[46px] text-sm font-semibold leading-none rounded-full bg-black text-white ">
              AC
            </span>
          </div>
        ) : (
          <div className={"flex flex-row justify-end items-center gap-5"}>
            <Link href={"/auth/login"}>
              <div
                className={
                  "bg-black text-white rounded-md  min-w-32 h-8 p-3 flex items-center font-roboto justify-center"
                }
              >
                Login
              </div>
            </Link>
            <Link href={"/auth/login"}>
              <button
                className={
                  "bg-black text-white rounded-md  min-w-32 h-8 p-3 flex items-center font-roboto justify-center"
                }
              >
                Register
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
