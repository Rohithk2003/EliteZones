"use client";
// pages/auth/error.js
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const ErrorPage = () => {
	const searchParams = useSearchParams();
	const error = searchParams.get("error");

	const errorMessages: { [key: string]: string } = {
		Configuration: "There is a configuration error. Please check your setup.",
		AccessDenied: "You do not have permission to access this page.",
		Verification: "The verification token is invalid or has expired.",
		default: "An unknown error occurred. Please try again later.",
	};

	const errorMessage = error
		? errorMessages[error as string] || errorMessages.default
		: errorMessages.default;

	return (
		<div style={{ padding: "20px", textAlign: "center" }}>
			<h1>Error</h1>
			<p>{errorMessage}</p>
			<Link href="/">
				<a>Go back to home</a>
			</Link>
		</div>
	);
};

export default ErrorPage;
