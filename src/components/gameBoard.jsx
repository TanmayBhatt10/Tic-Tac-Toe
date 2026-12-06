import { useState } from "react";

const initialBoard = [
    [null,null,null],
    [null,null,null],
    [null,null,null]
];

export default function GameBoard({ onCellSelect, playerSymbol}){
    const [gameBoard, setGameBoard] = useState(initialBoard);

    function handleGameBoard(rowIndex, colIndex){
        setGameBoard((prevGameBoard) => {
            const updatedBoard = [...prevGameBoard.map(innerArray => [...innerArray])];
            updatedBoard[rowIndex][colIndex] = playerSymbol;
            console.log(playerSymbol)
            return updatedBoard;
        });

    onCellSelect();
    }

    return<ol id='game-board'>
        {gameBoard.map((row, rowIndex) => <li key={rowIndex}>
            <ol>{row.map((col, colIndex) => <li key={colIndex}>
                <button onClick={() => handleGameBoard(rowIndex, colIndex)}>{col}</button></li>)}</ol>
        </li> )}
    </ol>;
}
