const mysql = require('mysql2');
const dotenv = require('dotenv');

// .env file ko load karna
dotenv.config();

// MySQL connection create karna using environment variables
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',   // .env file se password load hoga
    database: process.env.DB_NAME || 'educational_game'
});

// Database se connect hona
db.connect((err) => {
    if (err) {
        console.error('Database Connection Error: ', err);
        return;
    }
    console.log('✅ MySQL Database Connected');
});

module.exports = db;
