"use client";
import PopupModel from "@/components/Model";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { redirect, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";

export default function TokenPlan() {
  const params = useSearchParams();
  const [title, setTitle] = React.useState(
    params.get("reason") !== null ? "Info" : "Info",
  );
  const [message, setMessage] = React.useState(
    params.get("reason")
      ? params.get("reason")
      : "You have to buy a plan to add an apartment",
  );
  const [showModel, setShowModel] = React.useState(false);
  const { data } = useSession();
  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <>
      <PopupModel
        showModel={showModel}
        setShowModel={setShowModel}
        confirmAction={() => {}}
        cancelAction={() => {}}
        title={title}
        message={message ? message : ""}
      />
      <div className="w-full min-h-screen flex justify-center gap-20 items-center">
        <section className="">
          <div className="container grid gap-12 px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Payment Plan
                </h2>
                <p className="max-w-[900px] text-white md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Select the plan that best fits your needs and budget.
                </p>
              </div>
            </div>
            <div className=" place-items-center gap-6">
              <div
                className="rounded-lg border bg-card max-w-4xl text-card-foreground shadow-sm"
                data-v0-t="card"
              >
                <div className="p-6 grid gap-4">
                  <h3 className="whitespace-nowrap text-2xl font-semibold leading-none tracking-tight">
                    Plan
                  </h3>
                  <div className="text-4xl font-bold">₹ 999</div>
                </div>
                <div className="max-w-2xl flex justify-start px-6 items-center">
                  <ul role="list" className="space-y-5 list-disc my-7">
                    <li className="flex items-center">
                      <span className="text-base font-normal leading-tight text-black ms-3">
                        Add 1 apartment
                      </span>
                    </li>
                    <li className="flex">
                      <span className="text-base font-normal leading-tight text-black ms-3">
                        Validity 90 days
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center p-6">
                  <a
                    href={"/payment?plan=add-basic"}
                    className="inline-flex  hover:bg-main/50 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-main text-white  hover:bg-main h-10 px-4 py-2 w-full"
                  >
                    Select
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
