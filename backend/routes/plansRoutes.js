const express = require("express");
const router = express.Router();
const { getAllPlans, getPlanById } = require("../controllers/plansController");

// GET /api/plans - Get all plans with durations
router.get("/", getAllPlans);

// GET /api/plans/:id - Get plan by ID
router.get("/:id", getPlanById);

module.exports = router;
