import { Header } from "@/shared/components/header"
import { FeaturesSection } from "@/shared/components/landing-components/features"
import { Footer } from "@/shared/components/landing-components/footer"
import { HeroSection } from "@/shared/components/landing-components/hero"
import { HowItWorksSection } from "@/shared/components/landing-components/how-it-works"
import type { Metadata } from "next"

export const metadata: Metadata = {
	title: "Бесплатный анализ шахматных партий онлайн | Chess Analyzer",
	description:
		"Анализируйте шахматные партии онлайн с помощью Stockfish. Находите ошибки, неточности и зевки, изучайте качество каждого хода и улучшайте свою игру.",
	authors: [{ name: "M1rxcle", url: "https://github.com/m1rxcle" }],
	keywords: [
		"chess",
		"chess.js",
		"next",
		"full-stack",
		"stockfish",
		"Бесплатный анализ шахматных партий онлайн",
		"Анализ партий Chess.com",
		"Анализ ходов Stockfish",
		"Поиск шахматистов Chess.com.",
		"Ошибки, неточности и зевки в шахматах",
		"Просмотр истории шахматных партий",
	],
	openGraph: {
		siteName: "Chess Analyzer",
		locale: "ru_RU",
		type: "website",
		images: [
			{
				url: "/images/og-image.png",
				width: 844,
				height: 604,
				alt: "Chess Analyzer",
			},
		],
	},

	twitter: {
		card: "summary_large_image",
		images: ["/images/og-image.png"],
	},
	alternates: {
		canonical: "/",
	},
}

export default function HomePage() {
	return (
		<section>
			<Header isHomePage={true} />
			<main>
				<HeroSection />
				<FeaturesSection />
				<HowItWorksSection />
			</main>
			<Footer />
		</section>
	)
}
