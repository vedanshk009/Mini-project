const express = require("express");
const { sendJson } = require("../utils/response");

const router = express.Router();

router.get("/login", (req, res) => {
  return sendJson(res, 200, "Use POST /login with email and password");
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendJson(res, 400, "All fields required");
  }

  if (email === "admin@gmail.com" && password === "1234") {
    return sendJson(res, 200, "Login Success");
  }

  return sendJson(res, 401, "Invalid Credentials");
});

module.exports = router;