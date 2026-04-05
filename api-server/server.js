require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const predictRoutes = require('./routes/predict');
const optimizeRoutes = require('./routes/optimize');
const simulateRoutes = require('./routes/simulate');
const dataRoutes = require('./routes/data');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/predict', predictRoutes);
app.use('/optimize', optimizeRoutes);
app.use('/simulate', simulateRoutes);
app.use('/data', dataRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'SmartMess API Server is running!' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Node.js API Server running on port ${PORT}`);
});
