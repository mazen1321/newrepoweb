const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const foodRoutes = require("./routes/foodRoutes");
const plansRoutes = require("./routes/plansRoutes");
const servicesRoutes = require("./routes/servicesRoutes");
const usersRoutes = require("./routes/usersRoutes");
const questionsRoutes = require("./routes/questionsRoutes");
const dietsRoutes = require("./routes/dietsRoutes");
const subscriptionsRoutes = require("./routes/subscriptionsRoutes");

// Mount routes
app.use("/api/food", foodRoutes);
app.use("/api/plans", plansRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/questions", questionsRoutes);
app.use("/api/diets", dietsRoutes);
app.use("/api/subscriptions", subscriptionsRoutes);

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Oxygen Gym & Spa API",
        endpoints: {
            food: "/api/food",
            plans: "/api/plans",
            services: "/api/services",
            users: "/api/users",
            questions: "/api/questions",
            diets: "/api/diets",
            subscriptions: "/api/subscriptions"
        }
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
