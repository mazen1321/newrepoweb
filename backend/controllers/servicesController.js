const db = require("../config/db");

/* =========================
   GET ALL SERVICES
========================= */
exports.getAllServices = async (req, res) => {
    try {
        const [results] = await db.query("SELECT * FROM services");
        res.json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* =========================
   GET SERVICE BY ID (with coaches and schedule)
========================= */
exports.getServiceById = async (req, res) => {
    try {
        const { id } = req.params;

        // Get service
        const [services] = await db.query(
            "SELECT * FROM services WHERE id = ?",
            [id]
        );

        if (services.length === 0) {
            return res.status(404).json({ message: "Service not found" });
        }

        // Get coaches for this service
        const [coaches] = await db.query(
            "SELECT * FROM coaches WHERE service_id = ?",
            [id]
        );

        // Get schedule for this service
        const [schedules] = await db.query(
            "SELECT * FROM schedules WHERE service_id = ?",
            [id]
        );

        const result = {
            ...services[0],
            coaches,
            schedule: schedules[0] || null
        };

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
