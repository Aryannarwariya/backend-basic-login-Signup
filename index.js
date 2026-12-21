require("dotenv").config();
const path = require("path");
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());

// Allow browser requests from index.html
app.use(function (req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Serve the HTML file at http://localhost:3000
app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Auth routes
app.use("/", authRoutes);

async function startServer() {
  await connectDB();

  let port = process.env.PORT;
  if (!port) {
    port = 3000;
  }

  app.listen(port, function () {
    console.log("Server running on http://localhost:" + port);
  });
}

startServer();
