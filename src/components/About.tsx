const experience = [
	{
		period: "Sep 2025 — Feb 2026",
		title: "Freelance · Akkarga Plus",
		text: "Built and deployed a website for a local business — frontend and backend. Live at akkarga.com.ua.",
	},
	{
		period: "Sep 2024 — Mar 2025",
		title: "Team Challenge",
		text: "Frontend features in React and TypeScript, teamwork through Git.",
	},
	{
		period: "2002 — 2014",
		title: "Economic Analyst",
		text: "Regional Tax Administration, Odesa region.",
	},
];

const education = [
	"BSc Software Engineering — Odesa National Polytechnic University",
	"MSc Management — Odesa National Polytechnic University",
	"Agentic Modernization: Intelligence Engineer — SoftServe Academy (2026)",
	"Python Pro, React, Node.js, QA API Testing — Hillel IT School",
	"Google AI — Google",
];

const skills = [
	{
		group: "Frontend",
		items: [
			"React",
			"Next.js",
			"TypeScript",
			"JavaScript",
			"HTML5",
			"CSS3",
			"Tailwind CSS",
		],
	},
	{
		group: "Backend",
		items: ["Python", "Django", "DRF", "Node.js", "PostgreSQL", "Prisma"],
	},
	{
		group: "AI",
		items: ["Sentence Transformers", "pgvector", "Ollama", "CrewAI"],
	},
	{
		group: "Tools",
		items: ["Git", "Docker", "Postman", "Vite", "Render", "Vercel"],
	},
];

const card = "rounded-[28px] border-2 border-ink shadow-brutal-lg";

export default function About() {
	return (
		<section
			id="about"
			className="mx-auto grid max-w-6xl grid-cols-1 gap-7 px-6 py-20 md:px-8 lg:grid-cols-3"
		>
			{/* Bio */}
			<div
				className={`${card} bg-accent p-8 text-white md:p-11 lg:col-span-2`}
			>
				<h2 className="font-heading text-5xl font-extrabold tracking-[-0.04em] md:text-6xl">
					About me
				</h2>
				<p className="mt-5 text-lg leading-relaxed md:text-xl">
					Software engineer building full-stack web apps with Python,
					Django, React and Next.js — from responsive interfaces and
					REST APIs to authentication and AI-powered features.
				</p>
				<p className="mt-4 text-lg leading-relaxed md:text-xl">
					Before tech I spent 12 years as an economic analyst, so
					I&apos;m used to working with data, deadlines and real
					business needs. I work well both independently and in a
					team.
				</p>
			</div>

			{/* Experience */}
			<div className={`${card} flex flex-col gap-6 bg-surface p-8`}>
				<h3 className="font-heading text-2xl font-extrabold tracking-[-0.03em] text-foreground">
					Experience
				</h3>
				{experience.map((item) => (
					<div key={item.title}>
						<p className="text-sm font-bold text-accent">
							{item.period}
						</p>
						<p className="mt-1 text-lg font-bold text-foreground">
							{item.title}
						</p>
						<p className="mt-1 text-foreground">{item.text}</p>
					</div>
				))}
			</div>

			{/* Skills */}
			<div className={`${card} bg-surface p-8 md:p-10 lg:col-span-2`}>
				<h3 className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-foreground">
					Toolkit
				</h3>
				<div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
					{skills.map(({ group, items }) => (
						<div key={group}>
							<p className="text-sm font-bold text-muted">
								{group}
							</p>
							<ul className="mt-3 flex flex-wrap gap-2">
								{items.map((item) => (
									<li
										key={item}
										className="rounded-full border-2 border-ink bg-background px-3 py-1 text-sm font-bold text-foreground"
									>
										{item}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>

			{/* Education and languages */}
			<div className={`${card} flex flex-col gap-6 bg-peach p-8`}>
				<div>
					<h3 className="font-heading text-2xl font-extrabold tracking-[-0.03em] text-foreground">
						Education
					</h3>
					<ul className="mt-4 flex flex-col gap-3">
						{education.map((item) => (
							<li key={item} className="text-foreground">
								{item}
							</li>
						))}
					</ul>
				</div>

				<div>
					<h3 className="font-heading text-2xl font-extrabold tracking-[-0.03em] text-foreground">
						Languages
					</h3>
					<p className="mt-3 text-foreground">
						Ukrainian — native · English — B1
					</p>
				</div>
			</div>
		</section>
	);
}
