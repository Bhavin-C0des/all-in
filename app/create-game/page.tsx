"use client";

import { useState } from "react";

export default function CreateGamePage(){
	type Player = {
		id: number;
		name: string;
	};

	const [players, setPlayers] = useState<Player[]>([{ id: 1, name: ""}]);

	const [nextPlayerId, setNextPlayerId] = useState(2);

	const handleChange = (id: number, event: React.ChangeEvent<HTMLInputElement>) => {
		const newArray = players.map((player) => {
			if (player.id === id) {
				return { ...player, name: event.target.value };
			}
			return player;
		})
		setPlayers(newArray);
	}
		
	const handleAddPlayer = () => {
		const newPlayer: Player = {
			id: nextPlayerId,
			name: "",
		};
		setPlayers([...players, newPlayer]);
		setNextPlayerId(nextPlayerId + 1);
	}

	const handleRemovePlayer = (id: number) => {
		const newArray = players.filter((player) => player.id !== id);
		setPlayers(newArray);
	}


	return(
		<div className="flex flex-col items-center py-8 gap-4">
			<h1 className="text-4xl font-bold">Add Players</h1>

			<div className="flex flex-col gap-2">
				{players.map((player) => (
					<div className="flex gap-2 items-center" key={player.id}>
						<input
							value={player.name}
							className="border rounded-3xl px-4 py-2"
							onChange={(event) => handleChange(player.id, event)}
						/>
						<button
							onClick={() => handleRemovePlayer(player.id)}
							className="bg-red-600 text-white font-semibold py-2 px-4 rounded-3xl"
						>
							Remove
						</button>
					</div>
				))}
			</div>

			<button 
				onClick={handleAddPlayer}
				className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-3xl"
			>
				Add Player
			</button>
		</div>
	)
}