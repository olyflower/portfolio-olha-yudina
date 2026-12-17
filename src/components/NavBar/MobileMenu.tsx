"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { contactLink, navLinks } from "./nav-links";

type Props = {
	open: boolean;
	onClose: () => void;
	activeId?: string | null;
};

const allLinks = [...navLinks, contactLink];

export default function MobileMenu({ open, onClose, activeId }: Props) {
	if (!open) return null;

	return (
		<>
			<div onClick={onClose} className="fixed inset-0 z-40 bg-black/40" />

			<div className="fixed right-0 top-0 z-50 flex h-screen w-72 flex-col border-l-2 border-ink bg-background p-6">
				<div className="mb-12 flex justify-end">
					<button
						onClick={onClose}
						aria-label="Close menu"
						className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink bg-surface text-foreground shadow-brutal-sm transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
					>
						<X size={22} />
					</button>
				</div>

				<nav className="flex flex-col gap-6">
					{allLinks.map((link) => {
						const isActive = activeId === link.href.replace("#", "");
						return (
							<Link
								key={link.href}
								href={link.href}
								onClick={onClose}
								className={`w-fit rounded-lg px-2 font-heading text-3xl font-extrabold ${
									isActive
										? "bg-yellow text-[#111111]"
										: "text-foreground"
								}`}
							>
								{link.label}
							</Link>
						);
					})}
				</nav>
			</div>
		</>
	);
}