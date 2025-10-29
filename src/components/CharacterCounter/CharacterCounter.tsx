import type { CharacterCounterProps } from "../../types";
import { useState } from "react";
import TextInput from "../TextInput/TextInput";
import StatsDisplay from "../StatsDisplay/StatsDisplay";
import type { TextStats } from "../../types";

export default function CharacterCounter({
	minWords,
	maxWords,
	targetReadingTime,
}: CharacterCounterProps) {
	//input text
	const [text, setText] = useState<string>("");
	const [stats, setStats] = useState<TextStats>({
		characterCount: 0,
		wordCount: 0,
		readingTime: 0,
	});

	//handle text update
	const handleChange = (input: string) => {
		setText(input);
		console.log(input, text);
		//do the count
		// characterCount();
		setStats((prevState) => ({
			...prevState,
			characterCount: characterCount(input),
			wordCount: wordCount(input),
			readingTime: readingTime(input),
		}));

		console.log(stats);
	};

	const characterCount = (text: string): number => {
		return text.length;
	};

	const wordCount = (text: string): number => {
		const words = text.trim().split(" ");
		// Filter out any empty strings that might result from multiple spaces
		return words.filter((word) => word.length > 0).length;
	};

	const readingTime = (text: string): number => {
		return Math.round(wordCount(text) / 3);
	};

	return (
		<div className="w-full flex flex-col justify-center items-center gap-y-4">
			<TextInput
				onTextChange={handleChange}
				placeholder="I know what you did yesterday..."
				initialValue=""
			/>
			<div className="w-full bg-white p-4 bg-white border border-gray-300 rounded-lg gap-y-4 flex flex-col">
				<StatsDisplay stats={stats} targetReadingTime={3} />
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
		</div>
	);
}
