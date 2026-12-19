import { nunito } from "@/shared/lib/fonts"
import Provider from "@/shared/providers/provider"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
	metadataBase: new URL("https://mira-chess.vercel.app/"),

	verification: {
		google: "Iskp-4a8oDV-DUwmLZL5nVtoqBiRfjPPJ69DsYHnz2o",
	},

	title: {
		default: "Chess Analyzer — бесплатный анализ шахматных партий",
		template: "",
	},

	applicationName: "Chess Analyzer",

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
