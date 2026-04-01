import { useEffect, useState } from "react";

function Chat({ socket, user, room }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);

  const sendMessage = async () => {
    if (message !== "") {
      const data = {
        room,
        author: user,
        message,
        time: new Date().toLocaleTimeString(),
      };
      socket.emit("send_message", data);
      setMessages((list) => [...list, data]);
      setMessage("");
    }
  };

  useEffect(() => {
    socket.emit("join_room", { room, username: user });
    socket.on("load_messages", (data) => setMessages(data));
    socket.on("receive_message", (data) => setMessages((list) => [...list, data]));
    socket.on("online_users", (data) => setUsers(data));
  }, []);

  return (
    <div>
      <h3>Online Users</h3>
      {users.map((u, i) => (<p key={i}>{u}</p>))}
      <div style={{ height: "300px", overflowY: "scroll" }}>
        {messages.map((msg, i) => (
          <p key={i}><b>{msg.author}</b>: {msg.message} ({msg.time})</p>
        ))}
      </div>
      <input value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;