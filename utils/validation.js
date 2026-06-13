// utils/validation.js

function validateHabitPayload(body) {
  const errors = [];

  if (!body.name || typeof body.name !== 'string' || body.name.trim().length === 0) {
    errors.push('name is required and must be a non-empty string');
  }

  if (body.description !== undefined && typeof body.description !== 'string') {
    errors.push('description must be a string if provided');
  }

  if (body.targetPerWeek === undefined) {
    errors.push('targetPerWeek is required');
  } else if (typeof body.targetPerWeek !== 'number' || !Number.isInteger(body.targetPerWeek) || body.targetPerWeek <= 0) {
    errors.push('targetPerWeek must be a positive integer');
  }

  return errors;
}

function isValidDateString(dateStr) {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateStr)) return false;

  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return false;

  const [year, month, day] = dateStr.split('-').map(Number);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() + 1 === month &&
    date.getUTCDate() === day
  );
}

function validateCheckinPayload(body) {
  const errors = [];

  if (!body.date || !isValidDateString(body.date)) {
    errors.push('date must be a valid YYYY-MM-DD string');
  }

  if (body.completed !== undefined && typeof body.completed !== 'boolean') {
    errors.push('completed must be a boolean');
  }

  return errors;
}

module.exports = {
  validateHabitPayload,
  validateCheckinPayload
};

