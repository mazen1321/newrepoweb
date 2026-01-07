const db = require("../config/db");

/* =========================
   GET ALL FOOD ITEMS
========================= */
exports.getAllFood = async (req, res) => {
    try {
        const [results] = await db.query(`
      SELECT f.*, c.name as category_name 
      FROM food_items f 
      JOIN food_categories c ON f.category_id = c.id
      ORDER BY f.category_id, f.id
    `);
        res.json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET ALL CATEGORIES
========================= */
exports.getCategories = async (req, res) => {
    try {
        const [results] = await db.query("SELECT * FROM food_categories");
        res.json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET FOOD BY CATEGORY ID
========================= */
exports.getFoodByCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const [results] = await db.query(
            `SELECT f.*, c.name as category_name 
       FROM food_items f 
       JOIN food_categories c ON f.category_id = c.id 
       WHERE f.category_id = ?`,
            [id]
        );
        res.json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
