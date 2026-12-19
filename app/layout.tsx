import { nunito } from "@/shared/lib/fonts"
import Provider from "@/shared/providers/provider"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
	metadataBase: new URL("https://mira-chess.vercel.app/"),

	title: {
		default: "Chess Analyzer — бесплатный анализ шахматных партий",
		template: "%s | Chess Analyzer",
	},

	applicationName: "Chess Analyzer",

	openGraph: {
		siteName: "Chess Analyzer",
		locale: "ru_RU",
		type: "website",
		images: [
			{
				url: "/images/hero.png",
				width: 1200,
				height: 630,
				alt: "Chess Analyzer",
			},
		],
	},

	twitter: {
		card: "summary_large_image",
		images: ["/images/hero.png"],
	},

	robots: {
		index: true,
		follow: true,
	},
}

export default function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="ru" className={`${nunito.className} h-full antialiased `}>
			<body className="min-h-screen flex flex-col background text-primary">
				<Provider>{children} </Provider>
			</body>
		</html>
	)
}
