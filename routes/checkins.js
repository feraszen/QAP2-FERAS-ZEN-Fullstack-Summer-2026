// routes/checkins.js

const express = require('express');
const router = express.Router({ mergeParams: true });

const habits = require('../data/habits');
const checkins = require('../data/checkins');
const { generateId } = require('../utils/id');
const { validateCheckinPayload } = require('../utils/validation');

// GET /habits/:habitId/checkins
router.get('/', (req, res) => {
  const habitId = Number(req.params.habitId);

  const habit = habits.find(h => h.id === habitId);
  if (!habit) {
    return res.status(404).json({ error: 'Habit not found' });
  }

  const habitCheckins = checkins.filter(c => c.habitId === habitId);
  res.json(habitCheckins);
});

// POST /habits/:habitId/checkins
router.post('/', (req, res) => {
  const habitId = Number(req.params.habitId);

  const habit = habits.find(h => h.id === habitId);
  if (!habit) {
    return res.status(404).json({ error: 'Habit not found' });
  }

  const errors = validateCheckinPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Invalid check-in data',
      details: errors
    });
  }

  const newCheckin = {
    id: generateId(),
    habitId,
    date: req.body.date,
    completed: req.body.completed !== undefined ? req.body.completed : true
  };

  checkins.push(newCheckin);

  res.status(201).json(newCheckin);
});

module.exports = router;

