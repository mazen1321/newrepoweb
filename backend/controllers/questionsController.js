const db = require("../config/db");

/* =========================
   SUBMIT A QUESTION
========================= */
exports.submitQuestion = async (req, res) => {
    try {
        const { name, question } = req.body;

        // Validate input
        if (!question) {
            return res.status(400).json({ message: "Question is required" });
        }

        // Insert question
        const [result] = await db.query(
            "INSERT INTO questions (name, question) VALUES (?, ?)",
            [name || "Anonymous", question]
        );

        res.status(201).json({
            message: "Question submitted successfully",
            questionId: result.insertId
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET ALL QUESTIONS (optional - for admin)
========================= */
exports.getAllQuestions = async (req, res) => {
    try {
        const [results] = await db.query(
            "SELECT * FROM questions ORDER BY created_at DESC"
        );
        res.json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
