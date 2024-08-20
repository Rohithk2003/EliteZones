"use client";
import PopupModel from "@/components/Model";
import { useSession } from "next-auth/react";
import {
  redirect,
  useParams,
  useRouter,
  useSearchParams,
} from "next/navigation";
import React, { useEffect } from "react";
import api from "../api";
import { AddPayments } from "@/database/addpayments";
import { toast } from "react-toastify";
import { AddToken } from "@/database/addToken";
import { PathParamsContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";

export default function Payment() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const [title, setTitle] = React.useState("");
  const params = useSearchParams();
  const plan = params.get("plan");
  const [message, setMessage] = React.useState("");
  const [showModel, setShowModel] = React.useState(false);
  const [confirmAction, setConfirmAction] = React.useState(() => () => {});
  const [totalAmount, setTotalAmount] = React.useState(0);
  useEffect(() => {
    if (plan === "add-basic") {
      setTotalAmount(999);
    } else if (plan === "basic") {
      setTotalAmount(3000);
    } else {
      setTotalAmount(10000);
    }
  }, [plan]);
  const handlePayment = async () => {
    if (session) {
      if (plan === "add-basic") {
        const formdata = new FormData();
        formdata.append("amount", "999");
        formdata.append("payment_status", "success");
        const res = await AddPayments({
          formdata,
          accessToken: session.access,
        });
        if (res.status == 200) {
          formdata.append("payment_id", res.data.id);
          const res_second = await AddToken({
            formdata,
            accessToken: session.access,
          });
          if (res_second.status == 200) {
            await update({ token: 1 });
            setTitle("Payment Success");
            setMessage("Payment was successful");
            setShowModel(true);
            setConfirmAction(() => () => {
              window.location.href = "/add-apartment";
            });
          } else {
            toast("Failed to allocate token please contact support");
          }
        } else {
          toast("Failed");
        }
        return;
      } else {
        if (plan === "basic") {
          const formdata = new FormData();
          formdata.append("amount", "3000");
          formdata.append("payment_status", "success");
          const res = await AddPayments({
            formdata,
            accessToken: session.access,
          });
          await update({ credits: 10 });
          formdata.append("credits", "10");
          const updateCredits = await api.patch(
            "/api/update/credits/" + session?.user.id + "/",
            formdata,
          );
          if (res && updateCredits) {
            setTitle("Payment Success");
            setMessage("Payment was successful");
            setShowModel(true);
            setConfirmAction(() => () => {
              window.location.href = `${params.get("redirecturl")}`;
            });
          } else {
            setTitle("Payment Failed");
            setMessage("Payment was not successful");
            setShowModel(true);
          }
        } else {
          const formdata = new FormData();
          formdata.append("amount", "10000");
          formdata.append("payment_status", "success");
          const res = await AddPayments({
            formdata,
            accessToken: session.access,
          });
          await update({ credits: 50 });
          formdata.append("credits", "50");
          const updateCredits = await api.patch(
            "/api/update/credits/" + session?.user.id + "/",
            formdata,
          );
          if (res && updateCredits) {
            setTitle("Payment Success");
            setMessage("Payment was successful");
            setShowModel(true);
            setConfirmAction(() => () => {
              window.location.href = `${params.get("redirecturl")}`;
            });
          } else {
            toast("Failed to allocate credits please contact support");
          }
        }
      }
    }
  };
  return (
    <>
      <PopupModel
        showModel={showModel}
        setShowModel={setShowModel}
        confirmAction={confirmAction}
        cancelAction={() => {}}
        title={title}
        message={message}
      />
      <section className="w-full min-h-screen bg-white flex justify-center items-center">
        <div className="bg-white py-8 antialiased  md:py-16">
          <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-xl font-semibold text-gray-900  sm:text-2xl">
                Payment
              </h2>

              <div className="mt-6 sm:mt-8 lg:flex lg:items-start lg:gap-12">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handlePayment();
                  }}
                  className="w-full rounded-lg border border-gray-200 bg-white p-4 shadow-sm  sm:p-6 lg:max-w-xl lg:p-8"
                >
                  <div className="mb-6 grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label
                        htmlFor="full_name"
                        className="mb-2 block text-sm font-medium text-gray-900 "
                      >
                        Full name (as displayed on card)*
                      </label>
                      <input
                        type="text"
                        id="full_name"
                        className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-primary-500 focus:ring-primary-500   "
                        placeholder="Bonnie Green"
                      />
                    </div>

                    <div className="col-span-2 sm:col-span-1">
                      <label
                        htmlFor="card-number-input"
                        className="mb-2 block text-sm font-medium text-gray-900 "
                      >
                        {" "}
                        Card number*{" "}
                      </label>
                      <input
                        type="text"
                        id="card-number-input"
                        className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 pe-10 text-sm text-gray-900 focus:border-primary-500 focus:ring-primary-500    "
                        placeholder="xxxx-xxxx-xxxx-xxxx"
                        // pattern="^4[0-9]{12}(?:[0-9]{3})?₹ "
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="card-expiration-input"
                        className="mb-2 block text-sm font-medium text-gray-900 "
                      >
                        Card expiration*{" "}
                      </label>
                      7,191.00
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
                          <svg
                            className="h-4 w-4 text-gray-500 "
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill-rule="evenodd"
                              d="M5 5a1 1 0 0 0 1-1 1 1 0 1 1 2 0 1 1 0 0 0 1 1h1a1 1 0 0 0 1-1 1 1 0 1 1 2 0 1 1 0 0 0 1 1h1a1 1 0 0 0 1-1 1 1 0 1 1 2 0 1 1 0 0 0 1 1 2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2ZM3 19v-7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm6.01-6a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm2 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-10 4a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm2 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0Z"
                              clip-rule="evenodd"
                            />
                          </svg>
                        </div>
                        <input
                          datepicker-format="mm/yy"
                          id="card-expiration-input"
                          type="text"
                          className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 ps-9 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500    "
                          placeholder="12/23"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="cvv-input"
                        className="mb-2 flex items-center gap-1 text-sm font-medium text-gray-900 "
                      >
                        CVV*
                        <button
                          data-tooltip-target="cvv-desc"
                          data-tooltip-trigger="hover"
                          className="text-gray-400 hover:text-gray-900  "
                        >
                          <svg
                            className="h-4 w-4"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill-rule="evenodd"
                              d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm9.408-5.5a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2h-.01ZM10 10a1 1 0 1 0 0 2h1v3h-1a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-1v-4a1 1 0 0 0-1-1h-2Z"
                              clip-rule="evenodd"
                            />
                          </svg>
                        </button>
                        <div
                          id="cvv-desc"
                          role="tooltip"
                          className="tooltip invisible absolute z-10 inline-block rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white opacity-0 shadow-sm transition-opacity duration-300 "
                        >
                          The last 3 digits on back of card
                          <div
                            className="tooltip-arrow"
                            data-popper-arrow
                          ></div>
                        </div>
                      </label>
                      <input
                        type="number"
                        id="cvv-input"
                        aria-describedby="helper-text-explanation"
                        className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-primary-500 focus:ring-primary-500   "
                        placeholder="•••"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center rounded-lg bg-primary-700 px-5 py-2.5 text-sm font-medium text-white bg-main hover:bg-main/50 focus:outline-none focus:ring-4  focus:ring-primary-300   "
                  >
                    Pay now
                  </button>
                </form>

                <div className="mt-6 grow sm:mt-8 lg:mt-0">
                  <div className="space-y-4 rounded-lg border border-gray-100 bg-gray-50 p-6 ">
                    <div className="space-y-2">
                      <dl className="flex items-center justify-between gap-4">
                        <dt className="text-base font-normal text-gray-500 ">
                          Original price
                        </dt>
                        <dd className="text-base font-medium text-gray-900 ">
                          ₹ {totalAmount}
                        </dd>
                      </dl>
                    </div>

                    <dl className="flex items-center justify-between gap-4 border-t border-gray-200 pt-2 ">
                      <dt className="text-base font-bold text-gray-900 ">
                        Total
                      </dt>
                      <dd className="text-base font-bold text-gray-900 ">
                        ₹ {totalAmount}
                      </dd>
                    </dl>
                  </div>

                  <div className="mt-6 flex items-center justify-center gap-8">
                    <img
                      className="h-8 w-auto dark:hidden"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/paypal.svg"
                      alt=""
                    />
                    <img
                      className="hidden h-8 w-auto dark:flex"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/paypal-dark.svg"
                      alt=""
                    />
                    <img
                      className="h-8 w-auto dark:hidden"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/visa.svg"
                      alt=""
                    />
                    <img
                      className="hidden h-8 w-auto dark:flex"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/visa-dark.svg"
                      alt=""
                    />
                    <img
                      className="h-8 w-auto dark:hidden"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/mastercard.svg"
                      alt=""
                    />
                    <img
                      className="hidden h-8 w-auto dark:flex"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/mastercard-dark.svg"
                      alt=""
                    />
                  </div>
                </div>
              </div>

              <p className="mt-6 text-center text-gray-500  sm:mt-8 lg:text-left">
                Payment processed by{" "}
                <a
                  href="#"
                  title=""
                  className="font-medium text-primary-700 underline hover:no-underline dark:text-primary-500"
                >
                  RazorPay
                </a>
                for
                <a
                  href="/"
                  title=""
                  className="pl-1 font-medium text-primary-700 underline hover:no-underline dark:text-primary-500"
                >
                  Elite Zones
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
