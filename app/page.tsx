export default function Home() {
  return (
    <main className="w-full h-screen flex flex-col items-center">
      <div className="flex flex-col w-full items-center py-20 gap-8">
        <h1 className="text-4xl">All In</h1>
        <p>Play poker with your friends!</p>
        <p>No chips? No problem.</p>
      </div>
      <div>
        <button className="bg-blue-600 w-32 h-32 rounded-full">Start Game</button>
      </div>
    </main>
  );
}