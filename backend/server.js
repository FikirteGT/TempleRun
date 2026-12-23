const express = require('express');
const cors = require('cors');

const playerRoutes = require('./routes/playerRoutes');
const scoreRoutes = require('./routes/scoreRoutes');
const leaderboardRoutes = require('./routes/leaderboardRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow requests from local frontend development servers (and file:// origin)
app.use(
  cors({
    origin: true,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Temple Runner backend is running!',
  });
});

// Mount API routes
app.use('/api', playerRoutes);
app.use('/api', scoreRoutes);
app.use('/api', leaderboardRoutes);

// Start the server on 0.0.0.0 so physical Android devices on the same Wi-Fi can connect
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Temple Runner backend running at http://0.0.0.0:${PORT}`);
});
