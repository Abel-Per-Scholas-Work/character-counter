import type { StatsDisplayProps } from "../../types";
import CharacterCounter from "../CharacterCounter/CharacterCounter";

export default function StatsDisplay({
	stats,
	showReadingTime = true,
}: StatsDisplayProps) {
	return (
		<div className="w-full bg-white px-4 py-8 bg-white border border-gray-300 rounded-lg">
			<div
				className={`grid grid-cols-1 ${
					showReadingTime ? "md:grid-cols-3" : "md:grid-cols-2"
				} text-center`}>
				<div>
					<p>Character</p>
					<p className="text-xl">{stats.characterCount}</p>
				</div>
				<div>
					<p>Words</p>
					<p
						className={`text-xl ${
							stats.wordCount === 0 ? "text-red-800" : ""
						}`}>
						{stats.wordCount}
					</p>
				</div>
				{showReadingTime && (
					<div>
						<p>Reading Time</p>
						<p className="text-xl">{stats.readingTime} min</p>
					</div>
				)}
			</div>
			<CharacterCounter minWords={25} maxWords={100} targetReadingTime={3} />
		</div>
	);
}
