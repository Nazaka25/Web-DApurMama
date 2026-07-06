const mysql = require('mysql2/promise');
require('dotenv').config();

// First, we connect without database to create it if it doesn't exist
const initializeDb = async () => {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });
        
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'catering_db'}\`;`);
        await connection.end();

        const pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'catering_db',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });

        // Create table
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                address TEXT NOT NULL,
                quantity INT NOT NULL,
                notes TEXT,
                special_notes TEXT,
                delivery_date DATE NOT NULL,
                status VARCHAR(50) DEFAULT 'Pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createTableQuery);
        console.log("Database & tables checked/created.");
        return pool;
    } catch (err) {
        console.error("Database initialization failed:", err);
    }
};

const poolPromise = initializeDb();

module.exports = {
    query: async (text, params) => {
        const pool = await poolPromise;
        return pool.query(text, params);
    }
};
