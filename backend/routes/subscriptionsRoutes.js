const express = require("express");
const router = express.Router();
const subscriptionsController = require("../controllers/subscriptionsController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Protected routes (require authentication)
router.post("/", authMiddleware, subscriptionsController.subscribe);
router.get("/my", authMiddleware, subscriptionsController.getMySubscriptions);

// Admin routes
router.get("/all", authMiddleware, adminMiddleware, subscriptionsController.getAllSubscriptions);
router.get("/users", authMiddleware, adminMiddleware, subscriptionsController.getAllUsers);

module.exports = router;
