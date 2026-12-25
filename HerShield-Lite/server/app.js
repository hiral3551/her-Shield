require('dotenv').config();
const express = require('express');
const cors = require('cors');
const auth = require('./middleware/authMiddleware');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/contacts', auth, require('./routes/contactRoutes'));
app.use('/api/alerts', auth, require('./routes/alertRoutes'));
app.use('/api/safety', auth, require('./routes/safetyRoutes'));
app.get('/api/dashboard', auth, require('./controllers/dashboardController'));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Express 5 forwards rejected async handlers to this error handler.
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'That record already exists' });
  if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message });
  if (err.status && err.status < 500) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

module.exports = app;
