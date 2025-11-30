const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const improvementRoutes = require("./routes/improvements");
const reportRoutes = require("./routes/reports");
const adminRoutes = require("./routes/admin");
const debugRoutes = require("./routes/debug");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/improvements", improvementRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/debug", debugRoutes);

// Health Check Route
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "HomeValor API is running" });
});

// Server Listening
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
