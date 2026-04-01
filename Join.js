import { useState } from "react";

function Join({ setRoom, setChat }) {
  const [roomInput, setRoomInput] = useState("");

  return (
    <div>
      <h2>Join Room</h2>
      <input onChange={(e) => setRoomInput(e.target.value)} placeholder="Room ID" />
      <button onClick={() => { setRoom(roomInput); setChat(true); }}>
        Join
      </button>
    </div>
  );
}

export default Join;