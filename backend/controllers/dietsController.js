const db = require("../config/db");

/* =========================
   GET ALL DIET PLANS
========================= */
exports.getAllDiets = async (req, res) => {
    try {
        const [results] = await db.query("SELECT * FROM diet_plans");

        // Parse JSON schedule for each plan
        const parsed = results.map(plan => ({
            ...plan,
            schedule: JSON.parse(plan.schedule || "{}")
        }));

        res.json(parsed);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET DIET BY TYPE (men/women)
========================= */
exports.getDietByType = async (req, res) => {
    try {
        const { type } = req.params;

        // Validate type
        if (type !== "men" && type !== "women") {
            return res.status(400).json({ message: "Type must be 'men' or 'women'" });
        }

        const [results] = await db.query(
            "SELECT * FROM diet_plans WHERE type = ?",
            [type]
        );

        if (results.length === 0) {
            return res.status(404).json({ message: "Diet plan not found" });
        }

        const plan = {
            ...results[0],
            schedule: JSON.parse(results[0].schedule || "{}")
        };

        res.json(plan);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
