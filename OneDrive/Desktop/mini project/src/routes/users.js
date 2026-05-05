const express = require("express");
const { sendJson } = require("../utils/response");

const router = express.Router();

let users = [];
let nextId = 1;

router.get("/", (req, res) => {
  return sendJson(res, 200, "Users fetched successfully", { users });
});

router.get("/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find((entry) => entry.id === userId);

  if (!user) {
    return sendJson(res, 404, "User not found");
  }

  return sendJson(res, 200, "User fetched successfully", { user });
});

router.post("/", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return sendJson(res, 400, "Name and email are required");
  }

  const duplicateUser = users.find((entry) => entry.email.toLowerCase() === String(email).toLowerCase());

  if (duplicateUser) {
    return sendJson(res, 409, "Duplicate email not allowed");
  }

  const user = {
    id: nextId++,
    name,
    email,
  };

  users.push(user);

  return sendJson(res, 201, "User added successfully", { user });
});

router.delete("/:id", (req, res) => {
  const userId = Number(req.params.id);
  const index = users.findIndex((entry) => entry.id === userId);

  if (index === -1) {
    return sendJson(res, 404, "User not found");
  }

  const deletedUser = users.splice(index, 1)[0];
  return sendJson(res, 200, "User deleted successfully", { user: deletedUser });
});

module.exports = router;