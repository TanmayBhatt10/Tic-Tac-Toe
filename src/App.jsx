import { useState } from "react";
import Player from "./components/player";
import GameBoard from "./components/gameBoard";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./WinningCombinations.js"
import GameOver from "./components/GameOver.jsx";

const initialBoard = [
    [null,null,null],
    [null,null,null],
    [null,null,null]
];

function fetchActivePlayer(gameTurn){
  let currentPlayer = 'X';

  if(gameTurn.length > 0 && gameTurn[0].player === 'X'){
    currentPlayer = 'O';
  }

  return currentPlayer;
}

function App() {
  const [gameTurn, setGameTurns] = useState([]);
  const [players, setPlayers] = useState({
    'X': "Player 1",
    'O': "Player 2"
  });
  
  const actvPlr = fetchActivePlayer(gameTurn);

  let gameBoard = [...initialBoard.map(array => [...array])];

  for(const turn of gameTurn){
      const {cell, player} = turn;
      const {row, col} = cell;

      gameBoard[row][col] = player;
  }
  
  let winner;

  for(const combination of WINNING_COMBINATIONS){
    const firstCellSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondCellSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdCellSymbol = gameBoard[combination[2].row][combination[2].column];

    if(firstCellSymbol && firstCellSymbol === secondCellSymbol && firstCellSymbol === thirdCellSymbol){
      winner = players[firstCellSymbol];
    }
  }

  const isDraw = gameTurn.length === 9 && !winner;

  function handleCellSelect(rowIndex, colIndex){

    setGameTurns(prev => {
      const currentPlayer = fetchActivePlayer(prev);

      const updatedTurns = [
        {cell: {row: rowIndex, col: colIndex}, player: currentPlayer}
        ,...prev 
      ];

      return updatedTurns;
    });
  }

  function restart(){
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName){
    setPlayers(prev => {
      return {...prev, [symbol]: newName}
    });
  };

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name={players.X} symbol="X" setName={handlePlayerNameChange} isActive={actvPlr === 'X'}/>
          <Player name={players.O} symbol="O" setName={handlePlayerNameChange} isActive={actvPlr === 'O'}/>
        </ol>
        {( winner || isDraw ) && <GameOver winner={winner} isDraw={isDraw} restart={restart}/>}
        <GameBoard 
          onCellSelect={handleCellSelect} 
          board = {gameBoard}
        />
      </div>
      <Log turnList={gameTurn} />
    </main>
  );
}

export default App;
