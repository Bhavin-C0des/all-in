import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <div className="flex flex-col items-center py-20 gap-4">
        <h1 className="text-5xl font-bold">All In</h1>
        <p className="text-lg">Play poker with your friends!</p>
        <p className="text-gray-500">No chips? No problem.</p>
      </div>

      <Link 
      href="/create-game"
      className="w-32 h-32 rounded-full bg-blue-600 text-white font-semibold flex items-center justify-center">
        Start Game
      </Link>
    </main>
  );
}