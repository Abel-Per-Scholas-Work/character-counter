import type { StatsDisplayProps } from "../../types";

export default function StatsDisplay({
	stats,
	showReadingTime = true,
}: StatsDisplayProps) {
	return (
		<div className="w-full bg-white p-4 bg-white border border-gray-300 rounded-lg">
			<div
				className={`grid ${
					showReadingTime ? "grid-col-3" : "grid-col-2"
				} text-center`}>
				<div>
					<p>Character</p>
					<p className="text-xl">{stats.characterCount}</p>
				</div>
				<div>
					<p>Words</p>
					<p className="text-xl">{stats.wordCount}</p>
				</div>
				{showReadingTime && (
					<div>
						<p>Reading Time</p>
						<p className="text-xl">{stats.readingTime}</p>
					</div>
				)}
			</div>
		</div>
	);
}
