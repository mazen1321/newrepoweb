const express = require("express");
const router = express.Router();
const { submitQuestion, getAllQuestions } = require("../controllers/questionsController");

// POST /api/questions - Submit a question
router.post("/", submitQuestion);

// GET /api/questions - Get all questions (for admin)
router.get("/", getAllQuestions);

module.exports = router;
