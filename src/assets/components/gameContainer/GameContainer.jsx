import { useState } from "react";
import Board from "../board/Board";
import Players from "../player/Players";
import GameOver from "../gameOver/GameOver";
import Logs from "../logs/Logs";
import "./gamecontainer.css";
 function getActivePlayer(movesArray){
  if (movesArray[0] == null) return "X";
  return movesArray[0].playerSymbol == "X" ? "O": "X";
}


export default function GameContainer() {
  const [gameMoves, setGameMoves] = useState([]);
  const[ winner , setWinner] = useState(null);
  const [winnerName, setWinnerName] = useState(null)
  const isDraw = gameMoves.length ==9 && !winner;
  function winnerHandler(move){
  setWinner(move);
}
  function handleTurn(rowIndex, colIndex) {
    
    setGameMoves((prevBoard) => {
      const activePlayer = getActivePlayer(prevBoard);
      const board = [
        {
          playerSymbol: activePlayer,
          col: colIndex,
          row: rowIndex,
        },
        ...prevBoard,
      ];
      return board;
    });
  };
  function resetGame(){
    setGameMoves([]);
    setWinner(null);
    setWinnerName(null)
  }

  function getWinnerName(name){
    setWinnerName(name)
  }
  return (
    <>
      <div className="relative game-wrapper  w-150 z-10 bg-gradient-to-b from-[#383624] to-[#282617] mx-auto rounded-xl">
        <Players player={getActivePlayer(gameMoves)} handle={getWinnerName} gameOver={winner}/>
        <Board handleTurn={handleTurn} turns={gameMoves} handleWin= {winnerHandler} />
        {(winner || isDraw) && <GameOver move={winnerName} onClick={resetGame} winner={winner}/>}
      </div>
      <Logs turns={gameMoves} />
    </>
  );
}
