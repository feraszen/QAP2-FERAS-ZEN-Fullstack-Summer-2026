// routes/habits.js

const express = require('express');
const router = express.Router();

const habits = require('../data/habits');
const checkins = require('../data/checkins');
const { generateId } = require('../utils/id');
const { validateHabitPayload } = require('../utils/validation');

// GET /habits
router.get('/', (req, res) => {
  res.json(habits);
});

// GET /habits/:id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const habit = habits.find(h => h.id === id);

  if (!habit) {
    return res.status(404).json({ error: 'Habit not found' });
  }

  res.json(habit);
});

// POST /habits
router.post('/', (req, res) => {
  const errors = validateHabitPayload(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Invalid habit data',
      details: errors
    });
  }

  const newHabit = {
    id: generateId(),
    name: req.body.name.trim(),
    description: req.body.description || '',
    targetPerWeek: req.body.targetPerWeek,
    createdAt: new Date().toISOString()
  };

  habits.push(newHabit);

  res.status(201).json(newHabit);
});

// PUT /habits/:id
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const habitIndex = habits.findIndex(h => h.id === id);

  if (habitIndex === -1) {
    return res.status(404).json({ error: 'Habit not found' });
  }

  const errors = validateHabitPayload(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Invalid habit data',
      details: errors
    });
  }

  const updatedHabit = {
    id,
    name: req.body.name.trim(),
    description: req.body.description || '',
    targetPerWeek: req.body.targetPerWeek,
    createdAt: habits[habitIndex].createdAt
  };

  habits[habitIndex] = updatedHabit;

  res.json(updatedHabit);
});

// DELETE /habits/:id
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const habitIndex = habits.findIndex(h => h.id === id);

  if (habitIndex === -1) {
    return res.status(404).json({ error: 'Habit not found' });
  }

  habits.splice(habitIndex, 1);

  for (let i = checkins.length - 1; i >= 0; i--) {
    if (checkins[i].habitId === id) {
      checkins.splice(i, 1);
    }
  }

  res.status(204).send();
});

module.exports = router;
