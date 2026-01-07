const express = require("express");
const router = express.Router();
const { getAllServices, getServiceById } = require("../controllers/servicesController");

// GET /api/services - Get all services
router.get("/", getAllServices);

// GET /api/services/:id - Get service by ID with coaches and schedule
router.get("/:id", getServiceById);

module.exports = router;
