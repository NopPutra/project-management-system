const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

const authRouter = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");
const projectRoute = require("./routes/projectRoute");
const taskRoute = require("./routes/taskRoute");

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Project Management System!",
  });
});

// Import The User Route
app.use("/api", authRouter);
app.use("/api", userRoute);
app.use("/api", projectRoute);
app.use("/api", taskRoute);

// app.use("/api", projectRoute);

// Server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port localhost:${PORT}`);
});
