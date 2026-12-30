export type ProjectTag = "Live" | "AI" | "Learning";

export type Project = {
	title: string;
	tech: string;
	description: string;
	image: string;
	liveUrl: string | null;
	githubUrl: string | null;
	tag: ProjectTag;
	featured?: boolean;
};

export const projects: Project[] = [
	{
		title: "Akkarga Plus",
		tech: "Django · React · Render",
		description:
			"Website for a local food business, live at akkarga.com.ua. Built and deployed end to end — frontend, backend, contact form with email delivery, privacy policy and corporate mail.",
		image: "/projects/akkarga.webp",
		liveUrl: "https://akkarga.com.ua",
		githubUrl: null,
		tag: "Live",
		featured: true,
	},
	{
		title: "Adaptive Travel Guide",
		tech: "Django · DRF · React · TypeScript · pgvector",
		description:
			"Full-stack travel platform that recommends places by semantic search (Sentence Transformers + pgvector) and builds trip plans with a route on the map. Google sign-in, UA/EN interface, dark theme.",
		image: "/projects/adaptive-travel-guide.webp",
		liveUrl: "https://adaptive-travel-guide.vercel.app",
		githubUrl: "https://github.com/olyflower/adaptive-travel-guide",
		tag: "AI",
	},
	{
		title: "Job Match Agent",
		tech: "Python · CrewAI · Ollama",
		description:
			"Multi-agent app that scores how well a resume fits a job post, using a local LLM plus analysis of the candidate's GitHub.",
		image: "/projects/job-agent.png",
		liveUrl: null,
		githubUrl: "https://github.com/olyflower/job-agent",
		tag: "AI",
	},
	{
		title: "Coffee Recipes",
		tech: "Next.js · TypeScript · Prisma · PostgreSQL · AWS S3",
		description:
			"Recipe app that shows what each coffee drink is made of, layer by layer. Google sign-in, favorites, admin panel, photo uploads checked by file content, unit tests and dark theme.",
		image: "/projects/coffee-recipes.webp",
		liveUrl: "https://coffee-recipes-nextjs.vercel.app",
		githubUrl: "https://github.com/olyflower/coffee-recipes-nextjs",
		tag: "Learning",
	},
	{
		title: "Talon Run Club",
		tech: "Next.js",
		description:
			"Website for a running club in three languages (EN/UK/BG), with a training schedule, events and a map. Bold dark design, mobile-first.",
		image: "/projects/talon-run-club.webp",
		liveUrl: "https://talon-run-club.vercel.app",
		githubUrl: "https://github.com/olyflower/talon-run-club",
		tag: "Learning",
	},
	{
		title: "Music Space",
		tech: "Vue · TypeScript · Django",
		description:
			"App for finding tracks on Spotify and saving favorites. Google sign-in, JWT in httpOnly cookies, server-side caching and backend tests.",
		image: "/projects/music-space.webp",
		liveUrl: null,
		githubUrl: "https://github.com/olyflower/music-space-v2",
		tag: "Learning",
	},
];
