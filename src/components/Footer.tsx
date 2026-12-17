export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 pb-10 text-sm font-medium text-muted md:px-8">
			<span>© {year} Olha Yudina</span>
			<span>Made with Next.js</span>
		</footer>
	);
}
