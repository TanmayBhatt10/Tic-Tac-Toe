import { useState } from "react";
import Player from "./components/player";
import GameBoard from "./components/gameBoard";
import Log from "./components/Log";

function App() {
  const [gameTurn, setGameTurns] = useState([]);
  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");
  const [actvplr, setActvPlr] = useState('X');

  function handleCellSelect(rowIndex, colIndex){
    setActvPlr((activeplayer) => activeplayer === 'X'? 'O' : 'X');
    setGameTurns(prev => {
      let currentPlayer = 'X';

      if(prev.length > 0 && prev[0].player === 'X'){
        currentPlayer = 'O';
      }

      const updatedTurns = [
        {cell: {row: rowIndex, col: colIndex}, player: actvplr}
        ,...prev 
      ];

      return updatedTurns;
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name={player1} symbol="X" setName={setPlayer1} isActive={actvplr === 'X'}/>
          <Player name={player2} symbol="O" setName={setPlayer2} isActive={actvplr === 'O'}/>
        </ol>
        <GameBoard 
          onCellSelect={handleCellSelect} 
          turns = {gameTurn}
        />
      </div>
      <Log turnList={gameTurn} />
    </main>
  );
}

export default App;
