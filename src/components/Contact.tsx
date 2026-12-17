"use client";

import { useState, type ComponentProps } from "react";
import { Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";

const contactLinks = [
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/olha-yudina/",
		Icon: FaLinkedin,
	},
	{
		label: "GitHub",
		href: "https://github.com/olyflower",
		Icon: FaGithub,
	},
	{
		label: "Telegram",
		href: "https://t.me/Olha_Yudina",
		Icon: FaTelegram,
	},
];

type Status = "idle" | "sending" | "sent" | "error";

const field =
	"w-full rounded-xl border-2 border-[#111111] bg-white px-4 py-3 text-[#111111] placeholder:text-[#6b6b6b] outline-none transition focus:shadow-[4px_4px_0_#111111]";

const label = "text-sm font-bold";

export default function Contact() {
	const [status, setStatus] = useState<Status>("idle");
	const [errorMessage, setErrorMessage] = useState("");

	const handleSubmit: NonNullable<
		ComponentProps<"form">["onSubmit"]
	> = async (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		const payload = Object.fromEntries(new FormData(form));

		setStatus("sending");
		setErrorMessage("");

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			const data = await response.json();

			if (!response.ok) {
				setErrorMessage(data.error ?? "Something went wrong.");
				setStatus("error");
				return;
			}

			form.reset();
			setStatus("sent");
		} catch {
			setErrorMessage("Network error. Please try again.");
			setStatus("error");
		}
	};

	return (
		<section id="contact" className="mx-auto max-w-6xl px-6 pb-20 md:px-8">
			<div className="grid gap-10 rounded-[28px] border-2 border-ink bg-yellow p-8 text-[#111111] shadow-brutal-lg md:p-11 lg:grid-cols-2">
				<div>
					<h2 className="font-heading text-5xl font-extrabold tracking-[-0.04em] md:text-6xl">
						Let&apos;s build something.
					</h2>

					<p className="mt-4 max-w-md text-lg">
						Open to full-time roles and freelance projects. Send me
						a message and I&apos;ll get back to you by email.
					</p>

					<div className="mt-8 flex flex-wrap gap-3">
						{contactLinks.map(({ label, href, Icon }) => (
							<a
								key={label}
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-5 py-2.5 font-bold shadow-[3px_3px_0_#111111] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
							>
								<Icon size={18} aria-hidden="true" />
								{label}
							</a>
						))}
					</div>
				</div>

				<form onSubmit={handleSubmit} className="flex flex-col gap-4">
					{/* Honeypot: hidden from people, bots fill it in */}
					<div className="absolute left-[-9999px]" aria-hidden="true">
						<label htmlFor="website">Website</label>
						<input
							id="website"
							name="website"
							type="text"
							tabIndex={-1}
							autoComplete="off"
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label htmlFor="name" className={label}>
							Name
						</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							maxLength={100}
							autoComplete="name"
							className={field}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label htmlFor="email" className={label}>
							Email
						</label>
						<input
							id="email"
							name="email"
							type="email"
							required
							maxLength={200}
							autoComplete="email"
							className={field}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label htmlFor="message" className={label}>
							Message
						</label>
						<textarea
							id="message"
							name="message"
							required
							minLength={10}
							maxLength={5000}
							rows={5}
							className={`${field} resize-y`}
						/>
					</div>

					<button
						type="submit"
						disabled={status === "sending"}
						className="inline-flex w-fit items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#2D5BFF] px-7 py-3.5 font-heading text-lg font-bold text-white shadow-[6px_6px_0_#111111] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none disabled:cursor-wait disabled:opacity-70"
					>
						<Send size={18} aria-hidden="true" />
						{status === "sending" ? "Sending…" : "Send message"}
					</button>

					{/* Announced by screen readers when it changes */}
					<p aria-live="polite" className="min-h-6 font-bold">
						{status === "sent" &&
							"Thanks! Your message is on its way — I'll reply soon."}
						{status === "error" && errorMessage}
					</p>
				</form>
			</div>
		</section>
	);
}
