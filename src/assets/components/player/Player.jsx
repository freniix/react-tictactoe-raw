
import "./player.css"
import { useState, useRef, useEffect } from "react";
export default function Player({ initialName, symbol , isActive, handle, gameOver}) {
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);
  const [playerName, setPlayerName] = useState(initialName);
  const nameRef = useRef(null);
  useEffect(() => {
    if (isEditing && inputRef.current) inputRef.current.focus();
  });
  function handleClick() {
    setIsEditing((wasEditing) => !wasEditing);
  }

  function changeName(e) {
    setPlayerName(e.target.value);
  }
  useEffect(()=>{
  if(gameOver == symbol){
    handle( nameRef.current.textContent)
  }},[gameOver])
  return (
    <li className={`${isActive ? "active" : ""}  parent w-2/5 h-4/5 flex items-center  justify-center gap-4`}>
      <span className="flex gap-5 items-center justify-between">
        {!isEditing ? (
          <span className=" w-30 text-start" ref={nameRef} >{playerName}</span>
        ) : (
          <input
            type="text"
            ref={inputRef}
            className="w-30  focus:outline-none focus:ring-0 "
            value={playerName}
            onChange={changeName}
          />
        )}

        <span className="text-2xl">{symbol}</span>
      </span>
      <button className="cursor-pointer w-5 hover:underline hover:text-[#f8ca31] " onClick={handleClick}>
        {!isEditing ? "Edit" : "Save"}
      </button>
    </li>
  );
}
