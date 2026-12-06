import { useState } from "react";
import Player from "./components/player";
import GameBoard from "./components/gameBoard";

function App() {
  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");
  const [actvplr, setActvPlr] = useState('X');

  function handleCellSelect(){
    setActvPlr((activeplayer) => activeplayer === 'X'? 'O' : 'X')
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name={player1} symbol="X" setName={setPlayer1} isActive={actvplr === 'X'}/>
          <Player name={player2} symbol="O" setName={setPlayer2} isActive={actvplr === 'O'}/>
        </ol>
        <GameBoard onCellSelect={handleCellSelect} playerSymbol={actvplr}/>
      </div>
    </main>
  );
}

export default App;
