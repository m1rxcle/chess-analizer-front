import { GameViewer } from "@/shared/components/game/game-viewer"
import type { Metadata } from "next"

export const metadata: Metadata = {
	title: "Анализ шахматной партии Stockfish онлайн | Chess Analyzer",
	description:
		"Анализируйте каждый ход шахматной партии с помощью Stockfish. Находите ошибки, неточности и зевки, оценивайте качество своей игры и изучайте лучшие продолжения.",
	authors: [{ name: "M1rxcle", url: "https://github.com/m1rxcle" }],
	keywords: ["chess", "chess.js", "next", "full-stack", "stockfish", "chess.com", "games"],
}

export default function AnalysisPage() {
	return <GameViewer mode="analysis" />
}
