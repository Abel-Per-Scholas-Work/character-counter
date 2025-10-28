import { useState } from "react";
import { TextInput } from "./components/TextInput/TextInput";
import StatsDisplay from "./components/StatsDisplay/StatsDisplay";
import type { TextStats } from "./types";

function App() {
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
		//average is 200 words per minute
		return Math.round(wordCount(text) / 200);
	};
	return (
		<main className="bg-slate-300">
			<section className="h-screen max-w-[85rem] mx-auto flex flex-col justify-center items-center gap-y-4">
				<TextInput
					onTextChange={handleChange}
					placeholder="I know what you did yesterday..."
					initialValue=""
				/>
				<StatsDisplay stats={stats} />
			</section>
		</main>
	);
}

export default App;
