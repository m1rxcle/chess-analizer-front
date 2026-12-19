import { Search } from "@/shared/components/search-page/search"
import type { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
	title: "Поиск шахматистов Chess.com | Chess Analyzer",
	description: "Найдите шахматиста по никнейму Chess.com, просматривайте историю его партий и переходите к анализу ходов с помощью Stockfish.",
	authors: [{ name: "M1rxcle", url: "https://github.com/m1rxcle" }],
	keywords: ["chess", "chess.js", "next", "full-stack", "stockfish", "chess.com"],
}

export default function SearchPage() {
	return (
		<Suspense fallback={null}>
			<Search />
		</Suspense>
	)
}
