function currentTime() {
  return new Date().toLocaleString();
}

function sendJson(res, statusCode, message, extra = {}) {
  return res.status(statusCode).json({
    message,
    time: currentTime(),
    ...extra,
  });
}

module.exports = {
  currentTime,
  sendJson,
};