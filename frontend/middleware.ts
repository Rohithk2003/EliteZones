import { getToken } from "next-auth/jwt";
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(async function middleware(req) {
	const token = await getToken({ req });
	const isAuthenticated = !!token;
	if (
		req.nextUrl.pathname.startsWith("/auth/login") ||
		req.nextUrl.pathname.startsWith("/auth/register") ||
		req.nextUrl.pathname.startsWith("/logout")
	) {
		if (isAuthenticated) {
			return NextResponse.redirect(new URL("/apartment", req.url));
		}
	}

	if (req.nextUrl.pathname.includes("/apartment")) {
		if (!isAuthenticated) {
			return NextResponse.redirect(new URL("/auth/login", req.url));
		}
	}
});
export const config = {
	matcher: ["/apartment", "/auth/register", "/logout"],
};
