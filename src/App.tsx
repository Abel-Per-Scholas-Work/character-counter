import React, { useState } from "react";
import { TextInput } from "./components/TextInput/TextInput";

function App() {
	//input text
	const [text, setText] = useState<string>("");

	//handle text update
	const handleChange = (input: string) => {
		setText(input);
		console.log(input, text);
	};
	return (
		<main className="bg-slate-300">
			<section className="h-screen max-w-[85rem] mx-auto flex flex-cols justify-center items-center">
				<TextInput onTextChange={handleChange} />
			</section>
		</main>
	);
}

export default App;
