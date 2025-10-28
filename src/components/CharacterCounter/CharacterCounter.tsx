import type { CharacterCounterProps } from "../../types";

export default function CharacterCounter({
	minWords,
	maxWords,
	targetReadingTime,
}: CharacterCounterProps) {
	return (
		<div className="pt-4">
			<div className="grid gird-cols-1 md:grid-cols-3 text-center text-sm text-stone-800">
				<div></div>
				<div>
					<p>
						Min: {minWords && minWords} | Max: {maxWords && maxWords}
					</p>
				</div>
				{targetReadingTime && (
					<div>
						<p>Time: {targetReadingTime} min</p>
					</div>
				)}
			</div>
		</div>
	);
}
