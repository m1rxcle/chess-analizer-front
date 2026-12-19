import { GameViewer } from "@/shared/components/game/game-viewer"
import type { Metadata } from "next"

type Props = {
	params: Promise<{ username: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { username } = await params

	return {
		title: `Шахматная партия ${username} | Chess analyzer`,
		description: "Конкретная игра найденного пользователя с сайта chess.com",
		authors: [{ name: "M1rxcle", url: "https://github.com/m1rxcle" }],
		keywords: ["chess", "chess.js", "next", "full-stack", "stockfish", "chess.com", "games"],
	}
}

export default function GamePage() {
	return <GameViewer mode="game" />
}
