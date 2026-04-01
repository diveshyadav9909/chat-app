import { useState } from "react";
import io from "socket.io-client";
import Auth from "./components/Auth";
import Join from "./components/Join";
import Chat from "./components/Chat";

const socket = io("http://localhost:3001");

function App() {
  const [user, setUser] = useState("");
  const [room, setRoom] = useState("");
  const [chat, setChat] = useState(false);

  return (
    <div>
      {!user ? (
        <Auth setUser={setUser} />
      ) : !chat ? (
        <Join setRoom={setRoom} setChat={setChat} />
      ) : (
        <Chat socket={socket} user={user} room={room} />
      )}
    </div>
  );
}

export default App;