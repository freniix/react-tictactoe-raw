import "./board.css";
import { useEffect } from "react";
import WinningMoves from "../WinningMoves";
const initialBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
function checkWinner(gameBoard, callBack) {
  for (const combination of WinningMoves) {
    const firstMove = gameBoard[combination[0].row][combination[0].col];
    //Basicaly it returns what inside the
    const secondMove = gameBoard[combination[1].row][combination[1].col];
    const thirdMove = gameBoard[combination[2].row][combination[2].col];
    if (firstMove && firstMove === secondMove && firstMove === thirdMove) {
      callBack(firstMove)
      break;
    }
  }
}
export default function Board({ handleTurn, turns, handleWin }) {
  const   board = initialBoard.map((innerArr) => [...innerArr]);
    for (const turn of turns) {
      const { col, row, playerSymbol } = turn;
      board[row][col] = playerSymbol;
    }

  useEffect(() => {
    checkWinner(board, ()=>handleWin(turns[0].playerSymbol));
  }, [turns]);

  return (
    <section className=" px-10 pb-4">
      <ol className="flex flex-wrap flex-col justify-center gap-5  p-5  ">
        {board.map((row, rowIndex) => {
          return (
            <ol key={rowIndex} className="flex items-center justify-around">
              {row.map((playerMove, colIndex) => (
                <li key={colIndex}>
                  <button
                    className="button"
                    onClick={() => handleTurn(rowIndex, colIndex)}
                    disabled={playerMove != null}
                  >
                    {playerMove}
                  </button>
                </li>
              ))}
            </ol>
          );
        })}
      </ol>
    </section>
  );
}
