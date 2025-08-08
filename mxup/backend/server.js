const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const connectDB = require("./config/db");
const requireAuth = require("./middleware/authMiddleware");
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const chatRoutes = require("./routes/chatRoutes");
const jwt = require("jsonwebtoken");
const User = require("./models/User"); // adjust path as needed

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // set to frontend URL in production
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

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
