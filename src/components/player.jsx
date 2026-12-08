import { useState } from "react";

function Player({ name, symbol, setName, isActive}){
    const [isEditing, setisEditing] = useState(false); 
    const [playerName, setplayerName] = useState("");

    function handleClick(){
        setisEditing(true);
        setplayerName(name);
    }
    function handleplayerName(option){
        if(option === "save"){
            if (playerName.trim() === "") {
                alert("Name Cannot be Blank");
                return;
            }
            else{
                setName(prev => ({
                    ...prev,
                    [symbol]: playerName
                }));
                setisEditing(false);
            }
        }
        else if(option === "cancel"){
            setisEditing(false);
        }
    }

    return(
        <li className={isActive? 'active': undefined}>
            <span className="player">
            <span className="player-name">
                {isEditing? <input 
                type="text" 
                value={playerName} 
                placeholder={name}
                onChange={(event) => {setplayerName(event.target.value)}}
                />
                : name}
            </span>
            <span className="player-symbol">"{symbol}"</span>
            </span>
            {isEditing? <button onClick={() => handleplayerName("save")} >Save</button>
            :  <button onClick={handleClick} >Edit</button>}
            {isEditing? <button onClick={() => handleplayerName("cancel")} >Cancel</button>: ""}
        </li>
    )
}

export default Player;
