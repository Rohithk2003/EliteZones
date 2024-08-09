import { NextResponse } from "next/server";

export async function POST(req: Request) {
	const accountSid = process.env.NEXT_PUBLIC_TWILIO_ACCOUNT_SID;
	const authToken = process.env.NEXT_PUBLIC_TWILIO_AUTH_TOKEN;
	const client = require("twilio")(accountSid, authToken);
	const { phoneNumber, message } = await req.json();
	const response = client.messages.create({
		body: message,
		from: process.env.NEXT_PUBLIC_TWILIO_PHONE_NUMBER,
		to: phoneNumber,
	});
	return NextResponse.json(
		{
			success: true,
		},
		{
			status: 200,
		}
	);
}
