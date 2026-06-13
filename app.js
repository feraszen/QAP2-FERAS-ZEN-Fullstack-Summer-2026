// app.js

const express = require('express');
const app = express();

// Routers
const habitsRouter = require('./routes/habits');
const checkinsRouter = require('./routes/checkins');

// Middleware
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

// Parse JSON
app.use(express.json());

// Routes
app.use('/habits', habitsRouter);
app.use('/habits/:habitId/checkins', checkinsRouter);

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Habit Tracker API running on http://localhost:${PORT}`);
});
