const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');
const authRoutes = require('./routes/auth.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// health API route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend server is running"
  });
});

// database health API route
app.get('/api/health/db', async (req, res, next) => {
  try {
    const result = await db.query('SELECT NOW()');
    res.status(200).json({
      success: true,
      message: "Database connected successfully",
      time: result.rows[0].now
    });
  } catch (error) {
    next(error);
  }
});

// ponytail: catch-all 404 for API routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// ponytail: global error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
