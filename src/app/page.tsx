import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/NavBar/Navbar";
import Projects from "@/components/Projects";
import Reveal from "@/components/Reveal";

export default function Home() {
	return (
		<>
			<Navbar />

			<main>
				<Hero />

				<Reveal>
					<Projects />
				</Reveal>

				<Reveal>
					<About />
				</Reveal>

				<Reveal>
					<Contact />
				</Reveal>
			</main>

			<Footer />
		</>
	);
}
