const mongoose = require('mongoose')

// This defines the shape of every note stored in MongoDB
const NoteSchema = new mongoose.Schema(
  {
    // The note title, required so you can't save a blank note
    title: {
      type: String,
      required: true
    },

    // The main body/content of the note
    body: {
      type: String,
      required: true
    }
  },
  {
    // Automatically adds createdAt and updatedAt timestamps
    timestamps: true
  }
)

// Export the model so our routes can use it
module.exports = mongoose.model('Note', NoteSchema)