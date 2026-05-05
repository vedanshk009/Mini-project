const express = require("express");
const requestLogger = require("./middleware/requestLogger");
const usersRouter = require("./routes/users");
const authRouter = require("./routes/auth");
const { sendJson } = require("./utils/response");

const app = express();

app.use(express.json());
app.use(requestLogger);

app.get("/", (req, res) => {
  return sendJson(res, 200, "Server Running");
});

app.use("/users", usersRouter);
app.use(authRouter);

app.use((req, res) => {
  return sendJson(res, 404, "Route not found");
});

module.exports = app;