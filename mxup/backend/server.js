const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const requireAuth = require("./middleware/authMiddleware");
const authController = require("./controllers/authControllers");

// Route imports
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

//connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Define routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", requireAuth, protectedRoutes);
app.use("/api/chat", requireAuth, chatRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
