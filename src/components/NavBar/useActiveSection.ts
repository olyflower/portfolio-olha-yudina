"use client";

import { useEffect, useState } from "react";

export function useActiveSection(ids: string[]) {
	const [activeId, setActiveId] = useState<string | null>(null);

	useEffect(() => {
		const update = () => {
			const line = window.innerHeight * 0.4;
			let current: string | null = null;

			for (const id of ids) {
				const section = document.getElementById(id);
				if (!section) continue;

				const { top, bottom } = section.getBoundingClientRect();
				if (top <= line && bottom > line) {
					current = id;
				}
			}

			const atBottom =
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 2;
			if (atBottom) {
				current = ids[ids.length - 1];
			}

			setActiveId(current);
		};

		const frame = requestAnimationFrame(update);

		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, [ids]);

	return activeId;
}
