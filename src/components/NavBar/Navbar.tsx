"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { contactLink, navLinks } from "./nav-links";
import MobileMenu from "./MobileMenu";
import { useActiveSection } from "./useActiveSection";

const sectionIds = [...navLinks, contactLink].map((link) =>
	link.href.replace("#", ""),
);

const press =
	"shadow-brutal-sm transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none";

export default function Navbar() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const activeId = useActiveSection(sectionIds);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header
			className={`sticky top-0 z-50 border-b-2 bg-background/95 backdrop-blur transition-colors duration-200 ${
				scrolled ? "border-ink" : "border-transparent"
			}`}
		>
			<div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 md:px-8">
				<Link
					href="/"
					aria-label="Back to top"
					className={`rounded-xl border-2 border-ink bg-yellow px-3.5 py-1 font-heading text-2xl font-extrabold text-[#111111] ${press}`}
				>
					OY
				</Link>

				<nav className="hidden items-center gap-3 md:flex">
					{navLinks.map((link) => {
						const isActive =
							activeId === link.href.replace("#", "");
						return (
							<Link
								key={link.href}
								href={link.href}
								className={`rounded-full border-2 border-ink px-5 py-2 text-sm font-bold ${press} ${
									isActive
										? "bg-yellow text-[#111111]"
										: "bg-surface text-foreground"
								}`}
							>
								{link.label}
							</Link>
						);
					})}

					<Link
						href={contactLink.href}
						className={`rounded-full border-2 border-ink bg-accent px-5 py-2 text-sm font-bold text-white ${press}`}
					>
						{contactLink.label}
					</Link>
				</nav>

				<button
					onClick={() => setOpen(true)}
					aria-label="Open menu"
					className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink bg-surface text-foreground md:hidden ${press}`}
				>
					<Menu size={22} />
				</button>
			</div>

			<MobileMenu
				open={open}
				onClose={() => setOpen(false)}
				activeId={activeId}
			/>
		</header>
	);
}
