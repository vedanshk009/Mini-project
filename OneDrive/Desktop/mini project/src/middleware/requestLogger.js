const { currentTime } = require("../utils/response");

function requestLogger(req, res, next) {
  console.log(`${req.method} ${req.originalUrl}`);
  console.log(`Request received at: ${currentTime()}`);
  next();
}

module.exports = requestLogger;