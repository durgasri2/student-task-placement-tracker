
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");
require("dns").setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
  console.error("MongoDB connection failed:", error);
});
// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Student Placement Tracker API is running"
  });
});

// Default route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student Placement Tracker API"
  });
});
