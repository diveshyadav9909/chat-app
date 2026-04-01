const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Server } = require("socket.io");

const User = require("./models/User");
const Message = require("./models/Message");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/chatApp");

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

let users = {};

app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashedPassword });
  await user.save();
  res.json("User Registered");
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.json("User not found");
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.json("Wrong password");
  const token = jwt.sign({ username }, "secretkey");
  res.json({ token, username });
});

io.on("connection", (socket) => {
  socket.on("join_room", async (data) => {
    socket.join(data.room);
    users[socket.id] = data.username;
    io.emit("online_users", Object.values(users));
    const messages = await Message.find({ room: data.room });
    socket.emit("load_messages", messages);
  });

  socket.on("send_message", async (data) => {
    const msg = new Message(data);
    await msg.save();
    io.to(data.room).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    delete users[socket.id];
    io.emit("online_users", Object.values(users));
  });
});

server.listen(3001, () => {
  console.log("Server running on port 3001");
});