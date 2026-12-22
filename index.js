require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const healthRoutes = require("./routes/healthRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", function (req, res) {
  res.sendFile(__dirname + "/index.html");
});

app.use("/", authRoutes);
app.use("/", healthRoutes);

connectDB();

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Server running on http://localhost:" + port);
});
