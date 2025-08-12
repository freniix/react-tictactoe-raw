import "./gameover.css"
export default function GameOver({move, winner,...rest}){
    return(
        <div id="game-over">
            <h2>Game Over!</h2 >
            {winner &&   ( <p>{move} won the game</p>)}
            {!winner && (<p>It's a Draw!</p>)}
            <button {...rest} >Rematch!</button>
        </div>
    )
}