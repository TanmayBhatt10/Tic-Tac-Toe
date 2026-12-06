import { useState } from "react";
import Player from "./components/player";
import GameBoard from "./components/gameBoard";

function App() {
  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");

  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <Player name={player1} symbol="X" setName={setPlayer1} />
          <Player name={player2} symbol="O" setName={setPlayer2} />
        </ol>
        <GameBoard />
      </div>
    </main>
  );
}

export default App;
