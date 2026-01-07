const db = require("../config/db");

/* =========================
   SUBSCRIBE TO A PLAN
========================= */
exports.subscribe = async (req, res) => {
    try {
        const userId = req.user.id;
        const { plan_id, duration_id } = req.body;

        if (!plan_id || !duration_id) {
            return res.status(400).json({ message: "Plan ID and Duration ID are required" });
        }

        // Get duration details for calculating expiry
        const [durations] = await db.query(
            "SELECT * FROM plan_durations WHERE id = ? AND plan_id = ?",
            [duration_id, plan_id]
        );

        if (durations.length === 0) {
            return res.status(404).json({ message: "Invalid plan or duration" });
        }

        const duration = durations[0];

        // Calculate expiry date based on duration
        let months = 1;
        if (duration.duration.includes("3")) months = 3;
        else if (duration.duration.includes("12")) months = 12;

        const expiresAt = new Date();
        expiresAt.setMonth(expiresAt.getMonth() + months);

        // Check if user already has active subscription for this plan
        const [existing] = await db.query(
            `SELECT id FROM user_subscriptions 
             WHERE user_id = ? AND plan_id = ? AND status = 'active'`,
            [userId, plan_id]
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: "You already have an active subscription for this plan" });
        }

        // Create subscription
        const [result] = await db.query(
            `INSERT INTO user_subscriptions (user_id, plan_id, duration_id, expires_at, status)
             VALUES (?, ?, ?, ?, 'active')`,
            [userId, plan_id, duration_id, expiresAt]
        );

        res.status(201).json({
            message: "Subscription created successfully",
            subscriptionId: result.insertId,
            expiresAt: expiresAt
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET MY SUBSCRIPTIONS
========================= */
exports.getMySubscriptions = async (req, res) => {
    try {
        const userId = req.user.id;

        const [subscriptions] = await db.query(
            `SELECT 
                us.id,
                us.subscribed_at,
                us.expires_at,
                us.status,
                sp.title as plan_title,
                sp.description as plan_description,
                pd.duration,
                pd.price
             FROM user_subscriptions us
             JOIN subscription_plans sp ON us.plan_id = sp.id
             JOIN plan_durations pd ON us.duration_id = pd.id
             WHERE us.user_id = ?
             ORDER BY us.subscribed_at DESC`,
            [userId]
        );

        res.json(subscriptions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET ALL SUBSCRIPTIONS (ADMIN)
========================= */
exports.getAllSubscriptions = async (req, res) => {
    try {
        const [subscriptions] = await db.query(
            `SELECT 
                us.id,
                us.subscribed_at,
                us.expires_at,
                us.status,
                u.id as user_id,
                u.name as user_name,
                u.email as user_email,
                sp.title as plan_title,
                pd.duration,
                pd.price
             FROM user_subscriptions us
             JOIN users u ON us.user_id = u.id
             JOIN subscription_plans sp ON us.plan_id = sp.id
             JOIN plan_durations pd ON us.duration_id = pd.id
             ORDER BY us.subscribed_at DESC`
        );

        res.json(subscriptions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET ALL USERS (ADMIN)
========================= */
exports.getAllUsers = async (req, res) => {
    try {
        const [users] = await db.query(
            `SELECT 
                u.id,
                u.name,
                u.email,
                u.role,
                COUNT(us.id) as subscription_count
             FROM users u
             LEFT JOIN user_subscriptions us ON u.id = us.user_id AND us.status = 'active'
             WHERE u.role != 'admin'
             GROUP BY u.id
             ORDER BY u.id DESC`
        );

        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
