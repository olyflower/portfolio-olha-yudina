import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
	name?: unknown;
	email?: unknown;
	message?: unknown;
	website?: unknown;
};

const transporter = nodemailer.createTransport({
	service: "gmail",
	auth: {
		user: process.env.GMAIL_USER,
		pass: process.env.GMAIL_APP_PASSWORD,
	},
});

const asString = (value: unknown) =>
	typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
	let data: ContactPayload;

	try {
		data = await request.json();
	} catch {
		return NextResponse.json({ error: "Invalid request" }, { status: 400 });
	}

	if (asString(data.website) !== "") {
		return NextResponse.json({ ok: true });
	}

	const name = asString(data.name).replace(/[\r\n]+/g, " ");
	const email = asString(data.email);
	const message = asString(data.message);

	if (!name || name.length > 100) {
		return NextResponse.json(
			{ error: "Please enter your name" },
			{ status: 400 },
		);
	}

	if (!EMAIL_RE.test(email) || email.length > 200) {
		return NextResponse.json(
			{ error: "Please enter a valid email" },
			{ status: 400 },
		);
	}

	if (message.length < 10 || message.length > 5000) {
		return NextResponse.json(
			{ error: "Message should be 10–5000 characters" },
			{ status: 400 },
		);
	}

	try {
		await transporter.sendMail({
			from: `"Portfolio contact" <${process.env.GMAIL_USER}>`,
			to: process.env.CONTACT_TO,
			replyTo: { name, address: email },
			subject: `Portfolio message from ${name}`,
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		});
	} catch (error) {
		console.error("Contact form send failed:", error);
		return NextResponse.json(
			{ error: "Could not send the message. Please try again later." },
			{ status: 500 },
		);
	}

	return NextResponse.json({ ok: true });
}
