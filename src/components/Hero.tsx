import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

const press =
	"shadow-brutal transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none";

export default function Hero() {
	return (
		<section id="home">
			<div className="mx-auto flex max-w-6xl flex-col items-center gap-14 px-6 py-16 md:flex-row md:px-8 md:py-24">
				<div className="min-w-0 flex-1">
					<span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mint px-4 py-1.5 text-sm font-bold text-foreground">
						<span
							className="h-2 w-2 rounded-full bg-foreground"
							aria-hidden="true"
						/>
						Open to work · Ukraine / Bulgaria · Remote
					</span>

					<h1 className="mt-6 font-heading text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
						Hi, I&apos;m Olha.
						<br />I make the web{" "}
						<span className="inline-block -rotate-2 rounded-2xl border-2 border-ink bg-yellow px-3 text-[#111111]">
							work.
						</span>
					</h1>

					<p className="mt-7 max-w-xl text-lg leading-relaxed text-foreground sm:text-xl">
						Full-stack developer — React, Next.js, Django and local
						AI. I build real things: one of them is a commercial
						website running live right now.
					</p>

					<div className="mt-9 flex flex-wrap gap-4">
						{/* Plain <a> for in-page anchors: always scrolls, even if the hash is already in the URL */}
						<a
							href="#contact"
							className={`inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-accent px-6 py-3.5 font-bold text-white ${press}`}
						>
							Let&apos;s talk
							<ArrowRight size={18} />
						</a>

						<a
							href="/resume.pdf"
							download="Olha-Yudina-Resume.pdf"
							className={`inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-surface px-6 py-3.5 font-bold text-foreground ${press}`}
						>
							Resume
							<Download size={18} />
						</a>
					</div>
				</div>

				<div className="w-full max-w-65 shrink-0 sm:max-w-xs md:w-80 md:max-w-none lg:w-96">
					<div className="relative aspect-4/5 rotate-2 overflow-hidden rounded-3xl border-2 border-ink bg-yellow shadow-[10px_10px_0_var(--accent)]">
						<Image
							src="/avame.jpg"
							alt="Olha Yudina"
							fill
							preload
							className="object-cover"
							sizes="(max-width: 768px) 260px, 384px"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}