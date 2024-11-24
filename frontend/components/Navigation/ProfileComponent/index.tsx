"use client";
import { Session } from "next-auth";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { PiCoin } from "react-icons/pi";
import { useRouter } from "next/navigation";

export default function ProfileComponent({
  session,
}: {
  session: Session | null;
}) {
  const [showDropDown, setShowDropDown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    setShowDropDown(!showDropDown);
  };

  const closeDropdown = () => {
    setShowDropDown(false);
  };
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    }

    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  return (
    <div className="relative bg-navbar text-white">
      <div className={""}>
        {session ? (
          <div
            onClick={toggleDropdown}
            className={`flex font-sans flex-row justify-end items-center gap-5 transition-all ease-in-out duration-700`}
          >
            <span
              className={`inline-flex items-center justify-center rounded-md size-10 text-sm font-semibold leading-none transition-all ease-in-out duration-700`}
            >
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  {session.user.gender === "Male" ? (
                    <img
                      className="object-cover rounded-full ring ring-gray-300 dark:ring-gray-600"
                      src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=4&w=880&h=880&q=100"
                      alt=""
                    />
                  ) : (
                    <img
                      className="object-cover rounded-full ring ring-gray-300 dark:ring-gray-600"
                      src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&h=764&q=100"
                      alt=""
                    />
                  )}
                </div>
              </div>
            </span>
          </div>
        ) : (
          <div className={"flex flex-row justify-end items-center gap-5"}>
            <Link href={"/auth/login"}>
              <div
                className={
                  "hover:bg-black text-white border rounded-2xl transition-all duration-300 ease-in-out hover:text-white border-gray-500 text-sm font-sans  min-w-20 h-10 p-3 flex items-center justify-center"
                }
              >
                Login
              </div>
            </Link>
            <Link href={"/auth/register"}>
              <button
                className={
                  "text-white border transition-all duration-300 ease-in-out border-gray-500 hover:bg-black hover:text-white font-sans rounded-2xl min-w-20 h-10 p-3 flex items-center justify-center"
                }
              >
                Register
              </button>
            </Link>
          </div>
        )}
      </div>
      <div
        ref={dropdownRef}
        className={`dropdown top-10 right-0 bg-navbar transition-all ease-in-out duration-500 overflow-hidden rounded-xl shadow-xl min-w-64 h-max z-[1000] ${showDropDown ? "opacity-1 absolute" : "opacity-0 z-[-100] hidden"}`}
      >
        <div className="p-3.5 font-sans flex flex-col gap-1.5">
          <div className="flex flex-row justify-between items-center">
            <p>{session?.user.username}</p>
            <div className="font-mono text-md items-center justify-center flex-row gap-1 flex">
              <PiCoin />
              {session?.user.credits}
            </div>
          </div>
          <div className="text-sm text-gray-500">{session?.user.email}</div>
          <div className="text-sm text-gray-500">
            {session?.user.is_admin ? "Admin" : "Basic user"}
          </div>
        </div>
        <ul className="p-2">
          {session?.user.is_admin && (
            <>
              {/* <div
                onClick={() => {
                  closeDropdown();
                  router.push("/add-apartment");
                }}
                className="relative hover:cursor-pointer select-none px-2 py-2.5 text-sm outline-none rounded-lg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3"
              >
                Add Apartment
              </div> */}
              <div
                onClick={() => {
                  closeDropdown();
                  router.push("/contact-requests");
                }}
                className="relative hover:cursor-pointer select-none px-2 py-2.5 text-sm outline-none rounded-lg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3"
              >
                Contact Requests
              </div>
            </>
          )}
          <div
            onClick={() => {
              closeDropdown();
              router.push("/list-apartments");
            }}
            className="relative hover:cursor-pointer select-none px-2 py-2.5 text-sm outline-none rounded-lg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3"
          >
            List Apartments
          </div>
          <div
            onClick={() => {
              closeDropdown();
              router.push("/logout");
            }}
            className="relative hover:cursor-pointer select-none px-2 py-2.5 text-sm outline-none rounded-lg data-[disabled]:pointer-events-none data-[disabled]:opacity-50 flex items-center gap-3"
          >
            Sign out
          </div>
        </ul>
      </div>
    </div>
  );
}
