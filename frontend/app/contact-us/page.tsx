"use client";
import React, { FormEvent } from "react";
import { authOptions } from "../api/auth/[...nextauth]/auth";
import { redirect, useSearchParams } from "next/navigation";
import { SendContactRequest } from "@/actions/contact";
import { useSession } from "next-auth/react";
import LoadingButton from "@/components/LoadingButton";
import { toast } from "react-toastify";

export default function Contact() {
  const { data: session, update } = useSession();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");
  const params = useSearchParams();
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const apartment_id = params.get("id");
    const apartmentName = params.get("name");
    if (session && apartment_id) {
      const formdata = new FormData();
      formdata.append("name", name);
      formdata.append("email", email);
      formdata.append("phone", phone);
      formdata.append("message", message);
      formdata.append("user_id", session?.user.id);
      formdata.append("apartment_id", apartment_id);
      setLoading(true);
      try {
        const response = await SendContactRequest(formdata, session.access);
        if (response.status === "success") {
          await update({
            credits: session.user.credits - 1,
          });

          const sendMail = async () => {
            const res = await fetch("/api/send", {
              method: "POST",
            });
            if (res.ok) {
              toast("Contact request sent successfully");
            } else {
              toast("Could not process your request.Please try again later");
            }
          };
          sendMail();
        }

        setLoading(false);
      } catch (e: any) {
        toast(e.response.data.detail || "Something went wrong");
        setLoading(false);
      }
    }
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen">
      <div className="w-full max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-muted-foreground mb-8">
              Have a question or want to schedule a showing? Fill out the form
              below and we&apos;ll get back to you as soon as possible.
            </p>
            <form
              onSubmit={(e) => {
                handleSubmit(e);
              }}
              className="space-y-4"
            >
              {" "}
              <input
                type="user_id"
                name="user_id"
                value={session?.user.user_id}
                hidden
              />
              <input
                type="text"
                name="apartment_id"
                // value={}
                hidden
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                />
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  name="email"
                  placeholder="Email"
                  type="email"
                />
              </div>
              <input
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                id="phone"
                name="phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                type="tel"
              />
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                id="message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
              ></textarea>
              {loading ? (
                <LoadingButton
                  text={"Submitting"}
                  className="inline-flex text-white hover:bg-main/80 bg-main items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50  text-main-foreground  h-10 px-4 py-2 w-full"
                />
              ) : (
                <button
                  className="inline-flex text-white hover:bg-main/80 bg-main items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50  text-main-foreground  h-10 px-4 py-2 w-full"
                  type="submit"
                >
                  Submit
                </button>
              )}
            </form>
          </div>
          <div className="bg-muted rounded-lg p-6 md:p-8 lg:p-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Contact Information
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-main
"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <div>
                  <p className="font-medium">+91 98765 43210</p>
                  <p className="text-muted-foreground">Mon-Fri, 9am-5pm</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6 text-main
"
                >
                  <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"></path>
                  <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"></path>
                </svg>
                <div>
                  <p className="font-medium">info@elitezones.com</p>
                  <p className="text-muted-foreground">
                    We typically respond within 1 business day
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
