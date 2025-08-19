// connection.js
const mysql = require('mysql');

// MySQL database se connection setup karna
const db = mysql.createConnection({
  host: 'localhost',  // MySQL server ka host (usually localhost)
  user: 'root',       // Aapka MySQL username
  password: '',       // Aapka MySQL password
  database: 'Educational-game'  // Aapke MySQL database ka naam
});

// Database se connect hona
db.connect((err) => {
  if (err) {
    console.log('Database se connection mein error:', err);
    return;
  }
  console.log('MySQL database se connect ho gaya!');
});

module.exports = db;  // db object ko export karna taake baaki files mein use kiya ja sake
