import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

import "./globals.css";

const bricolage = Bricolage_Grotesque({
	variable: "--font-bricolage",
	subsets: ["latin"],
});

const dmSans = DM_Sans({
	variable: "--font-dm-sans",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Olha Yudina — Software Engineer | Full-Stack Developer",
	description:
		"Full-stack developer working with React, Next.js, Django and local AI. Portfolio of commercial and personal projects.",
	other: {
		google: "notranslate",
	},
};

export const viewport = {
	themeColor: "#FFF8E7",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			translate="no"
			className={`${bricolage.variable} ${dmSans.variable}`}
		>
			<body>{children}</body>
		</html>
	);
}