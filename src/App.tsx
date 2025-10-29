import CharacterCounter from "./components/CharacterCounter/CharacterCounter";

function App() {
	return (
		<main className="bg-slate-300">
			<section className="h-screen max-w-[85rem] mx-auto flex flex-col justify-center items-center gap-y-4">
				<h1 className="text-2xl font-semibold">Character Counter</h1>
				<CharacterCounter minWords={25} maxWords={100} targetReadingTime={3} />
			</section>
		</main>
	);
}

export default App;
