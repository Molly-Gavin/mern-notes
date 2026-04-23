const express = require('express')
const router = express.Router()

// Pull in the Note model so we can talk to the database
const Note = require('../models/Notes')


// ── GET all notes ─────────────────────────────────────────
// Fetches every note from the database, newest first
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 })
    res.json(notes)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})


// ── GET a single note ─────────────────────────────────────
// Fetches one note by its ID (used when you click into a note)
router.get('/:id', async (req, res) => {
  try {
    const note = await Note.findById(req.params.id)
    res.json(note)
  } catch (err) {
    res.status(404).json({ error: 'Note not found' })
  }
})


// ── POST a new note ───────────────────────────────────────
// Creates a new note from the data sent by the frontend
router.post('/', async (req, res) => {
  try {
    const note = new Note({
      title: req.body.title,
      body: req.body.body
    })
    const saved = await note.save()
    res.json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})


// ── PUT (update) a note ───────────────────────────────────
// Finds a note by ID and updates it with new data
router.put('/:id', async (req, res) => {
  try {
    const updated = await Note.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title, body: req.body.body },
      { new: true }  // returns the updated version, not the old one
    )
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})


// ── DELETE a note ─────────────────────────────────────────
// Finds a note by ID and removes it from the database
router.delete('/:id', async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id)
    res.json({ message: 'Note deleted' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})


module.exports = router