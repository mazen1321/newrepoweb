const express = require("express");
const router = express.Router();
const { getAllFood, getCategories, getFoodByCategory } = require("../controllers/foodController");

// GET /api/food - Get all food items
router.get("/", getAllFood);

// GET /api/food/categories - Get all categories
router.get("/categories", getCategories);

// GET /api/food/category/:id - Get food by category
router.get("/category/:id", getFoodByCategory);

module.exports = router;
