const mysql = require("mysql2");
require("dotenv").config();

// Create connection pool with promise wrapper for async/await
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "gym_spa_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
  } else {
    console.log("MySQL Connected successfully");
    connection.release();
  }
});

// Export promise-based pool for async/await
module.exports = pool.promise();
