const express = require("express");
const http = require("http");
const cors = require("cors");
const connectDB = require("./config/db");
const requireAuth = require("./middleware/authMiddleware");
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const chatRoutes = require("./routes/chatRoutes");
const { createServer } = require("node:http");
const { join } = require("node:path");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // frontend URL
    methods: ["GET", "POST"],
  },
});

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", requireAuth, protectedRoutes);
app.use("/api/chat", requireAuth, chatRoutes);

io.on("connection", (socket) => {
  console.log("New client connected");

  //authenticate the user
  socket.on("authenticate", (token) => {
    try {
      const decoded = jwt.verify(token, "MxupSecretKey");
      connectedUsers[decoded.id] = socket.id; // Store mapping
      socket.userId = decoded.id; // Save on socket
      console.log(`User ${decoded.id} connected`);
    } catch (err) {
      console.error("Invalid token during socket connection");
      socket.disconnect();
    }
  });

  // Step 2: Listen for sending messages
  socket.on("sendMessage", ({ to, message }) => {
    console.log(`Message from ${socket.userId} to ${to}: ${message}`);

    // Emit to recipient if they are connected
    if (connectedUsers[to]) {
      io.to(connectedUsers[to]).emit("receiveMessage", {
        from: socket.userId,
        message,
        timestamp: new Date(),
      });
    }

    // TODO: Save message in DB (Messages collection)
  });
  // Step 3: Handle disconnection
  socket.on("disconnect", () => {
    console.log(`User ${socket.userId} disconnected`);
    delete connectedUsers[socket.userId]; // Remove from mapping
  });
});
// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
