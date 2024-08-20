import { getToken } from "next-auth/jwt";
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { plans } from "./constants/urls";

export default withAuth(async function middleware(req) {
  const token = await getToken({ req });
  const isAuthenticated = !!token;
  if (req.nextUrl.pathname.includes("/add-apartment")) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL("/auth/register", req.url));
    }
  }
  if (req.nextUrl.pathname.includes("/apartment")) {
    // if (!isAuthenticated) {
    // 	return NextResponse.redirect(new URL("/auth/login", req.url));
    // }
  }
  if (req.nextUrl.pathname.includes("/contact-us")) {
    if (isAuthenticated) {
      if (token.user.credits === 0 && token.user.is_admin === false) {
        return NextResponse.redirect(
          new URL(`/plans?redirecturl=${req.url}`, req.url),
        );
      }
    } else {
      return NextResponse.redirect(new URL("/auth/register", req.url));
    }
  }
  if (req.nextUrl.pathname.includes("/payment")) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL("/auth/register", req.url));
    }
  }
});
export const config = {
  matcher: ["/contact-us", "/payment", "/add-apartment"],
};
