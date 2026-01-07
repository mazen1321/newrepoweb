const db = require("../config/db");

/* =========================
   GET ALL PLANS WITH DURATIONS
========================= */
exports.getAllPlans = async (req, res) => {
    try {
        // Get all plans
        const [plans] = await db.query("SELECT * FROM subscription_plans");

        // Get all durations
        const [durations] = await db.query("SELECT * FROM plan_durations");

        // Combine plans with their durations
        const result = plans.map(plan => ({
            ...plan,
            features: JSON.parse(plan.features || "[]"),
            durations: durations.filter(d => d.plan_id === plan.id)
        }));

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET PLAN BY ID
========================= */
exports.getPlanById = async (req, res) => {
    try {
        const { id } = req.params;

        const [plans] = await db.query(
            "SELECT * FROM subscription_plans WHERE id = ?",
            [id]
        );

        if (plans.length === 0) {
            return res.status(404).json({ message: "Plan not found" });
        }

        const [durations] = await db.query(
            "SELECT * FROM plan_durations WHERE plan_id = ?",
            [id]
        );

        const result = {
            ...plans[0],
            features: JSON.parse(plans[0].features || "[]"),
            durations
        };

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
