import type { StatsDisplayProps } from "../../types";

export default function StatsDisplay({
	stats,
	minWords,
	maxWords,
	targetReadingTime,
	showReadingTime = true,
}: StatsDisplayProps) {
	const hours: number = Math.floor(stats.readingTime / 60);
	const minutes: number = Math.round(stats.readingTime % 60);

	return (
		<>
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
						className={`text-xl text-green-800 ${
							minWords
								? minWords > stats.wordCount
									? "text-red-800"
									: ""
								: "text-black"
						}
						${
							maxWords
								? maxWords < stats.wordCount
									? "text-red-800"
									: ""
								: "text-black"
						}`}>
						{stats.wordCount}
					</p>
				</div>
				{showReadingTime && (
					<div>
						<p>Reading Time</p>
						<p
							className={`text-xl ${
								targetReadingTime
									? targetReadingTime < stats.wordCount
										? "text-red-800"
										: ""
									: "text-black"
							}`}>
							{hours}:{minutes > 10 ? minutes : `0${minutes}`}
						</p>
					</div>
				)}
			</div>
		</>
	);
}
