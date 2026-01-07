const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/usersController");

// POST /api/users/register - Register new user
router.post("/register", register);

// POST /api/users/login - Login user
router.post("/login", login);

module.exports = router;
