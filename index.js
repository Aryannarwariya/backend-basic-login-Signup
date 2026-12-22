require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", function (req, res) {
  res.sendFile(__dirname + "/index.html");
});

const dbStates = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

app.get("/health", function (req, res) {
  const state = mongoose.connection.readyState;
  const database = dbStates[state] || "unknown";

  if (state === 1) {
    return res.status(200).json({
      status: "ok",
      database: database,
    });
  }

  return res.status(503).json({
    status: "error",
    database: database,
  });
});

app.use("/", authRoutes);

connectDB();

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Server running on http://localhost:" + port);
});
