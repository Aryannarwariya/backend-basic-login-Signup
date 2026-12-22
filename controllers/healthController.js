const mongoose = require("mongoose");

const dbStates = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

function getHealth(req, res) {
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
}

module.exports = {
  getHealth: getHealth,
};
