import { PlayerGamesList } from "@/shared/components/search-page/player-games-list"
import type { Metadata } from "next"

type Props = {
	params: Promise<{ username: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { username } = await params

	return {
		title: `Все игры ${username} | Chess analyzer`,
		description: `История шахматных партий игрока ${username} с Chess.com. Просматривайте сыгранные партии и анализируйте ходы с помощью Stockfish.`,
		authors: [{ name: "M1rxcle", url: "https://github.com/m1rxcle" }],
		keywords: ["chess", "chess.js", "next", "full-stack", "stockfish", "chess.com", "games"],
	}
}

export default function GamesPage() {
	return <PlayerGamesList />
}
