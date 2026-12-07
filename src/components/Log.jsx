export default function Log({ turnList }) {

    if(turnList.length === 0 ){
        return <p>No Moves Made Yet.</p>;
    }

    return <ol id='log'>
        {turnList.map(turn => 
            <li key={`${turn.cell.row}, ${turn.cell.col}`}>
                {turn.player} selected {turn.cell.row}, {turn.cell.col}
            </li>
        )}
    </ol>
}