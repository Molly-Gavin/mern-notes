// ── Imports ──────────────────────────────────────────────
// Express is the framework that creates our API server
const express = require('express')

// Mongoose is the library that connects to and talks to MongoDB
const mongoose = require('mongoose')

// CORS lets our React frontend make requests to this server
const cors = require('cors')

// dotenv loads our secret variables from the .env file
require('dotenv').config()

// Tell the server about our notes routes
const notesRouter = require('./routes/notes')


// ── App setup ─────────────────────────────────────────────
const app = express()

// Allow cross-origin requests from React (running on a different port)
app.use(cors())

// Allow the server to read JSON data from request bodies
app.use(express.json())


// ── Database connection ───────────────────────────────────
// Connect to MongoDB using the URI stored in .env
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err))


// ── Test route ────────────────────────────────────────────
// Visit localhost:5002 in the browser to confirm the server is alive
app.get('/', (req, res) => {
  res.send('Server is running!')
})

// Any request to /api/notes gets handled by notesRouter
app.use('/api/notes', notesRouter)

// ── Start the server ──────────────────────────────────────
// Use the port from .env if available, otherwise default to 5002
const PORT = process.env.PORT || 5002
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})