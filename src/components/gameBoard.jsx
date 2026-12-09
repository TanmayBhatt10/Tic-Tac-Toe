
export default function GameBoard({ onCellSelect, board }){

    return<ol id='game-board'>
        {board.map((row, rowIndex) => <li key={rowIndex}>
            <ol>{row.map((playerTurn, colIndex) => <li key={colIndex}>
                <button 
                    onClick={() => onCellSelect(rowIndex, colIndex)} 
                    disabled={playerTurn != null}> {playerTurn}
                </button></li>)}</ol>
        </li> )}
    </ol>;
}
