const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");
const { connection } = require("./db");
const { userRouter } = require("./routes/users.routes");
const { courseRoute } = require("./routes/courses.route");
const { videoRoute } = require("./routes/videos.route");

const cors = require("cors");
require("dotenv").config();

const User = require("./models/users.models"); // Import User model

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());


app.use("/users", userRouter);
app.use("/courses", courseRoute);
app.use("/videos", videoRoute);

// Store users connected via WebSocket
const users = {}; // Store connected users

io.on("connection", (socket) => {
  console.log("New user connected:", socket.id);

  socket.on("authenticate", async (token) => {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.UserModel.findById(decoded.id).select("name");

      if (user) {
        users[socket.id] = user.name; // Store username with socket ID
        socket.emit("authenticatedUser", user.name); // Send username to frontend
        console.log(`${user.name} joined the chat`);
      }
    } catch (error) {
      console.log("Invalid token, authentication failed");
    }
  });

  socket.on("sendMessage", (data) => {
    const username = users[socket.id]; // Get stored username
    io.emit("receiveMessage", { user: username, text: data.text });
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected`,socket.id);
    delete users[socket.id]; // Remove user from storage
  });
});



// Start server
server.listen(process.env.PORT || 5000, async () => {
  try {
    await connection;
    console.log(`Connected to DB`);
    console.log(`Server running on port ${process.env.PORT || 5000}`);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
});
