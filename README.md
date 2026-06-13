Habit Tracker API
-----------------

Overview:
A simple REST API built with Node.js and Express for managing habits and daily check-ins.
Data is stored in-memory using JavaScript arrays. The project demonstrates routing,
validation, error handling, and basic CRUD operations.

Project Structure and File Roles:

app.js
  - Main server file.
  - Loads routes and middleware.
  - Starts the Express server.

routes/habits.js
  - Handles all habit-related endpoints (list, create, update, delete).

routes/checkins.js
  - Handles check-in endpoints for a specific habit.
  - Uses mergeParams to access habitId.

data/habits.js
  - In-memory array storing all habits.

data/checkins.js
  - In-memory array storing all check-ins.

utils/id.js
  - Simple auto-increment ID generator.

utils/validation.js
  - Functions for validating habit and check-in data.

middleware/notFound.js
  - Returns a 404 response for unknown routes.

middleware/errorHandler.js
  - Handles server errors and returns a clean JSON response.

Note:
All data resets when the server restarts because storage is in-memory.
