const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const db = require('./db');  // Database Connection
const authRoutes = require('./routes/auth');  // ✅ Auth Routes Import

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// ✅ Use Auth Routes
app.use('/api/auth', authRoutes);  // 👈 Auth Routes Add Kiya

// Home Route
app.get('/', (req, res) => {
    res.send('Server is Running Successfully! 🚀');
});

// Port Configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});
