import { useState } from "react"
import Player from "./Player"
export default function Players( {player, handle , gameOver}){
    return(
        <ol className="w-full h-20 text-white flex justify-center items-center gap-20">
           <Player initialName="Player 1" symbol='X' isActive={player ==="X"} handle={handle} gameOver={gameOver}/>  
           <Player initialName="Player 2" symbol="O" isActive={player === "O"} handle={handle} gameOver={gameOver}/>        
        </ol>
    )
}