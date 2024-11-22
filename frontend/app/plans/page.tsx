"use client";
import PopupModel from "@/components/Model";
import { AddToken } from "@/database/addToken";
import axios from "axios";
import UpdateSession from "next-auth/jwt";
import { getServerSession, Session } from "next-auth";
import Link from "next/link";
import { redirect, useSearchParams } from "next/navigation";
import React, { use, useEffect } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { authOptions } from "../api/auth/[...nextauth]/auth";
import { useSession } from "next-auth/react";
import api from "../api";
import { backendUrl } from "@/constants/urls";
declare global {
  interface Window {
    Razorpay: any;
  }
}

const initializeRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };

    document.body.appendChild(script);
  });
};
const makePayment = async (
  update: any,
  session: Session | null,
  amountToBePaid: number,
) => {
  const res = await initializeRazorpay();
  if (!session) {
    alert("Please login");
    return;
  }
  if (!res) {
    alert("Razorpay SDK Failed to load");
    return;
  }
  console.log(session.access);
  try {
    const result = await axios.post(
      `${backendUrl}/apartment/razorpay_order`,
      {
        amount: amountToBePaid,
        name: "Rohith Krishnan",
      },
      {
        headers: {
          Authorization: `Bearer ${session.access}`,
        },
      },
    );
    const {
      merchantId = null,
      amount = null,
      currency = null,
      orderId = null,
    } = result.data;

    const options = {
      key: merchantId,
      amount: amount.toString(),
      currency: currency,
      name: "Elite Zones",
      description: "Test Transaction",
      order_id: orderId,
      handler: async function (response: any) {
        let payment_id = response.razorpay_payment_id;
        let order_id = response.razorpay_order_id;
        let signature = response.razorpay_signature;
        const res = await api.post(
          `${backendUrl}/apartment/razorpay_callback`,

          {
            razorpay_payment_id: payment_id,
            razorpay_order_id: order_id,
            razorpay_signature: signature,
          },
          {
            headers: {
              Authorization: `Bearer ${session.access}`,
            },
          },
        );
        if (res.data.status == "Payment Done") {
          if (amount === 3000) {
            await update({ credits: 10 });
          } else {
            await update({ credits: 50 });
          }
          toast("Payment successful");
          window.location.href = "/apartment/";
        } else {
          toast(
            "Payment failed please try again.If amount is deducted contact support",
          );
        }
      },
      redirect: true,
      prefill: {
        name: "Rohith Krishnan",
        email: "swapnil@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "None",
      },
      theme: {
        color: "#61dafb",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  } catch (e) {
    toast("Please log out and login again");
    return;
  }
};
export default function PaymentInterface() {
  const params = useSearchParams();
  const [title, setTitle] = React.useState(
    params.get("reason") !== null ? "Info" : "Info",
  );
  const { data: session, update } = useSession();
  const [message, setMessage] = React.useState(
    params.get("reason")
      ? params.get("reason")
      : "You dont have enough credits use contact feature",
  );
  const [showModel, setShowModel] = React.useState(true);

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
                  Choose your plan
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Select the plan that best fits your needs and budget.
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div
                className="rounded-lg border bg-card text-card-foreground shadow-sm"
                data-v0-t="card"
              >
                <div className="flex flex-col space-y-1.5 p-6">
                  <h3 className="whitespace-nowrap text-2xl font-semibold leading-none tracking-tight">
                    Basic
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Perfect for individuals and small teams.
                  </p>
                </div>
                <div className="p-6 grid gap-4">
                  <div className="text-4xl font-bold">₹ 3000</div>
                </div>
                <div className="max-w-2xl flex justify-start px-6 items-center">
                  <ul role="list" className="space-y-5 my-7">
                    <li className="flex items-center">
                      <svg
                        className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                      </svg>
                      <span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
                        10 credits
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center p-6">
                  <div
                    onClick={() => {
                      makePayment(update, session, 3000);
                    }}
                    className="inline-flex  hover:bg-main/50 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-main text-white  hover:bg-main h-10 px-4 py-2 w-full"
                  >
                    Select
                  </div>
                </div>
              </div>
              <div
                className="rounded-lg border bg-card text-card-foreground shadow-sm"
                data-v0-t="card"
              >
                <div className="flex flex-col space-y-1.5 p-6">
                  <h3 className="whitespace-nowrap text-2xl font-semibold leading-none tracking-tight">
                    Standard
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Ideal for growing teams and small businesses.
                  </p>
                </div>
                <div className="p-6 grid gap-4">
                  <div className="text-4xl font-bold">₹ 10000</div>
                </div>
                <div className="max-w-2xl flex justify-start px-6 items-center">
                  <ul role="list" className="space-y-5 my-7">
                    <li className="flex items-center">
                      <svg
                        className="flex-shrink-0 w-4 h-4 text-blue-700 dark:text-blue-500"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z" />
                      </svg>
                      <span className="text-base font-normal leading-tight text-gray-500 dark:text-gray-400 ms-3">
                        50 credits
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center p-6">
                  <div
                    onClick={() => {
                      makePayment(update, session, 10000);
                    }}
                    className="bg-main hover:bg-main/50 text-white inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50   hover:bg-main  h-10 px-4 py-2 w-full"
                  >
                    Select
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
