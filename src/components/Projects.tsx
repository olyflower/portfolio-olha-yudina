import Image from "next/image";
import { projects, type Project, type ProjectTag } from "@/constants/data";

const press =
	"shadow-brutal-sm transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none";

const cardBg: Record<ProjectTag, string> = {
	Live: "bg-surface",
	AI: "bg-sky",
	Learning: "bg-peach",
};

const linkClass =
	"underline decoration-2 underline-offset-4 transition hover:text-accent";

function ProjectLinks({ project }: { project: Project }) {
	return (
		<div className="flex flex-wrap gap-5 font-bold text-foreground">
			{project.liveUrl && (
				<a
					href={project.liveUrl}
					target="_blank"
					rel="noopener noreferrer"
					className={linkClass}
				>
					Live ↗
				</a>
			)}
			{project.githubUrl && (
				<a
					href={project.githubUrl}
					target="_blank"
					rel="noopener noreferrer"
					className={linkClass}
				>
					Code ↗
				</a>
			)}
		</div>
	);
}

export default function Projects() {
	const featured = projects.find((project) => project.featured);
	const rest = projects.filter((project) => !project.featured);

	return (
		<section
			id="projects"
			className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28"
		>
			<h2 className="font-heading text-5xl font-extrabold tracking-[-0.04em] text-foreground md:text-7xl">
				Things I built
			</h2>

			{featured && (
				<article className="mt-10 flex flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-surface shadow-brutal-lg md:flex-row">
					<div className="flex flex-1 flex-col gap-4 p-8 md:p-10">
						<span className="w-fit rounded-full border-2 border-ink bg-mint px-3 py-1 text-xs font-bold tracking-wide text-foreground">
							● LIVE · COMMERCIAL
						</span>

						<h3 className="font-heading text-4xl font-extrabold tracking-[-0.035em] text-foreground md:text-5xl">
							{featured.title}
						</h3>

						<p className="text-lg leading-relaxed text-foreground">
							{featured.description}
						</p>

						<p className="font-bold text-foreground">
							{featured.tech}
						</p>

						{featured.liveUrl && (
							<a
								href={featured.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								className={`mt-2 w-fit rounded-xl border-2 border-ink bg-yellow px-5 py-3 font-bold text-[#111111] ${press}`}
							>
								Visit {new URL(featured.liveUrl).hostname} ↗
							</a>
						)}
					</div>

					<div className="relative aspect-16/10 border-t-2 border-ink md:aspect-auto md:min-h-80 md:w-1/2 md:border-l-2 md:border-t-0">
						<Image
							src={featured.image}
							alt={`${featured.title} website screenshot`}
							fill
							className="object-cover object-top"
							sizes="(max-width: 768px) 100vw, 50vw"
						/>
					</div>
				</article>
			)}

			<div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
				{rest.map((project) => (
					<article
						key={project.title}
						className={`flex flex-col rounded-3xl border-2 border-ink p-3.5 shadow-brutal ${cardBg[project.tag]}`}
					>
						<div className="relative aspect-16/10 overflow-hidden rounded-2xl border-2 border-ink">
							<Image
								src={project.image}
								alt={`${project.title} screenshot`}
								fill
								className="object-cover object-top"
								sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
							/>
						</div>

						<div className="flex flex-1 flex-col gap-2.5 px-2 pb-2 pt-4">
							<div className="flex items-center justify-between gap-3">
								<h3 className="font-heading text-2xl font-extrabold tracking-[-0.02em] text-foreground">
									{project.title}
								</h3>
								<span className="shrink-0 rounded-full border-2 border-ink bg-surface px-2.5 py-0.5 text-xs font-bold text-foreground">
									{project.tag}
								</span>
							</div>

							<p className="text-foreground">
								{project.description}
							</p>

							<p className="mt-auto pt-1.5 text-sm font-bold text-foreground">
								{project.tech}
							</p>

							<ProjectLinks project={project} />
						</div>
					</article>
				))}
			</div>
		</section>
	);
}
