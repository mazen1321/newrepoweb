const express = require("express");
const router = express.Router();
const { getAllDiets, getDietByType } = require("../controllers/dietsController");

// GET /api/diets - Get all diet plans
router.get("/", getAllDiets);

// GET /api/diets/:type - Get diet by type (men/women)
router.get("/:type", getDietByType);

module.exports = router;
